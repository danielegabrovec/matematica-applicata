export type Vec3 = [number, number, number];
type Mat3 = [Vec3, Vec3, Vec3];
export type JointType = 'revolute' | 'prismatic' | 'fixed';
export type Joint = {
  id: string;
  name: string;
  type: JointType;
  xyz: Vec3;
  rpy: Vec3;
  axis: Vec3;
  min: number;
  max: number;
};
export type Waypoint = { time: number; q: number[] };
export type RobotProject = {
  version: 1;
  joints: Joint[];
  q: number[];
  target: Vec3;
  waypoints: Waypoint[];
};
type Transform = { position: Vec3; rotation: Mat3 };
const identity: Mat3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
const zero: Vec3 = [0, 0, 0];
const z: Vec3 = [0, 0, 1];
const finiteVec = (value: unknown): value is Vec3 =>
  Array.isArray(value) && value.length === 3 && value.every(scalar => typeof scalar === 'number' && Number.isFinite(scalar));
const add = (a: Vec3, b: Vec3): Vec3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const scale = (a: Vec3, s: number): Vec3 => [a[0] * s, a[1] * s, a[2] * s];
const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: Vec3, b: Vec3): Vec3 =>
  [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const norm = (a: Vec3) => Math.hypot(...a);
function normalize(a: Vec3): Vec3 {
  const size = norm(a);
  if (size < 1e-12) throw new Error('L’asse del giunto deve avere lunghezza positiva.');
  return scale(a, 1 / size);
}
function vector(matrix: Mat3, point: Vec3): Vec3 {
  return [dot(matrix[0], point), dot(matrix[1], point), dot(matrix[2], point)];
}
function product(a: Mat3, b: Mat3): Mat3 {
  const columns: Mat3 = [
    [b[0][0], b[1][0], b[2][0]], [b[0][1], b[1][1], b[2][1]], [b[0][2], b[1][2], b[2][2]],
  ];
  return a.map(row => columns.map(column => dot(row, column))) as Mat3;
}
function axisRotation(axis: Vec3, angle: number): Mat3 {
  const [x, y, zAxis] = axis;
  const c = Math.cos(angle), s = Math.sin(angle), t = 1 - c;
  return [
    [t*x*x + c, t*x*y - s*zAxis, t*x*zAxis + s*y],
    [t*x*y + s*zAxis, t*y*y + c, t*y*zAxis - s*x],
    [t*x*zAxis - s*y, t*y*zAxis + s*x, t*zAxis*zAxis + c],
  ];
}

function rpyRotation([roll, pitch, yaw]: Vec3): Mat3 {
  return product(axisRotation(z, yaw), product(axisRotation([0, 1, 0], pitch), axisRotation([1, 0, 0], roll)));
}

export const clampJoint = (joint: Joint, value: number) =>
  joint.type === 'fixed' ? 0 : Math.min(joint.max, Math.max(joint.min, value));

export function decodeRobot(input: unknown): RobotProject {
  const data = input as RobotProject;
  if (!data || data.version !== 1 || !Array.isArray(data.joints) || data.joints.length < 1 || data.joints.length > 12
    || !finiteVec(data.target) || !data.target.every(coordinate => Math.abs(coordinate) <= 100)
    || !Array.isArray(data.waypoints) || data.waypoints.length > 100) {
    throw new Error('Formato robot non valido o limite di giunti superato.');
  }
  const ids = new Set<string>();
  const joints = data.joints.map(joint => {
    if (!joint || typeof joint.id !== 'string' || !/^[a-zA-Z0-9_-]{1,50}$/.test(joint.id) || ids.has(joint.id)
      || typeof joint.name !== 'string' || joint.name.length > 40
      || !['revolute', 'prismatic', 'fixed'].includes(joint.type)
      || !finiteVec(joint.xyz) || !joint.xyz.every(coordinate => Math.abs(coordinate) <= 50)
      || !finiteVec(joint.rpy) || !joint.rpy.every(coordinate => Math.abs(coordinate) <= 100)
      || !finiteVec(joint.axis) || !joint.axis.every(coordinate => Math.abs(coordinate) <= 100)
      || !Number.isFinite(joint.min) || !Number.isFinite(joint.max) || joint.min > joint.max
      || Math.abs(joint.min) > 100 || Math.abs(joint.max) > 100) {
      throw new Error('Giunto, trasformazione o limiti non validi.');
    }
    ids.add(joint.id);
    return { ...joint, xyz: [...joint.xyz], rpy: [...joint.rpy], axis: joint.type === 'fixed' ? [...z] : normalize(joint.axis) } as Joint;
  });
  function validatePositions(positions: unknown) {
    if (!Array.isArray(positions) || positions.length !== joints.length || positions.some((value, i) =>
      !Number.isFinite(value) || Math.abs(clampJoint(joints[i], value) - value) > 1e-9)) {
      throw new Error('Coordinate articolari fuori dai limiti.');
    }
    return [...positions] as number[];
  }
  let lastTime = -1;
  const waypoints = data.waypoints.map(point => {
    if (!point || !Number.isFinite(point.time) || point.time < 0 || point.time > 3600 || point.time <= lastTime) {
      throw new Error('I tempi della traiettoria devono essere positivi o nulli e strettamente crescenti.');
    }
    lastTime = point.time;
    return { time: point.time, q: validatePositions(point.q) };
  });
  return { version: 1, joints, q: validatePositions(data.q), target: [...data.target], waypoints };
}

export function forwardKinematics(joints: Joint[], q: number[]) {
  let pose: Transform = { position: zero, rotation: identity };
  const frames = joints.map((joint, i) => {
    const origin = add(pose.position, vector(pose.rotation, joint.xyz));
    const pre = product(pose.rotation, rpyRotation(joint.rpy));
    const axis = vector(pre, normalize(joint.axis));
    const type = joint.type;
    pose = {
      position: type === 'prismatic' ? add(origin, scale(axis, q[i])) : origin,
      rotation: type === 'revolute' ? product(pre, axisRotation(normalize(joint.axis), q[i])) : pre,
    };
    return { ...pose, origin, axis, joint };
  });
  return { frames, tip: pose };
}

export function positionJacobian(joints: Joint[], q: number[]): Vec3[] {
  const { frames, tip } = forwardKinematics(joints, q);
  return frames.map(({ joint, origin, axis }) => joint.type === 'revolute'
    ? cross(axis, sub(tip.position, origin)) : joint.type === 'prismatic' ? axis : zero);
}

export function rankColumns(columns: Vec3[]): number {
  const threshold = Math.max(1, ...columns.map(norm)) * 1e-8;
  const orthogonal: Vec3[] = [];
  for (const column of columns) {
    let rest = column;
    for (const x of orthogonal) rest = sub(rest, scale(x, dot(rest, x)));
    if (norm(rest) > threshold) orthogonal.push(normalize(rest));
    if (orthogonal.length === 3) break;
  }
  return orthogonal.length;
}

type InverseResult = { solutions: number[][]; message: string; error: number };
function isZeroVector(a: Vec3) { return norm(a) < 1e-9; }
export function isPlanar2R(joints: Joint[]): boolean {
  if (joints.length !== 3) return false;
  const [a, b, c] = joints;
  return a.type === 'revolute' && b.type === 'revolute' && c.type === 'fixed'
    && isZeroVector(a.xyz) && a.axis[2] > 1 - 1e-9 && b.axis[2] > 1 - 1e-9
    && joints.every(joint => isZeroVector(joint.rpy) && Math.abs(joint.xyz[1]) < 1e-9 && Math.abs(joint.xyz[2]) < 1e-9)
    && b.xyz[0] > 1e-9 && c.xyz[0] > 1e-9;
}

function equivalentAngles(angle: number, min: number, max: number) {
  const turn = 2 * Math.PI;
  const start = Math.ceil((min - angle - 1e-9) / turn);
  const end = Math.floor((max - angle + 1e-9) / turn);
  return Array.from({ length: Math.max(0, end - start + 1) }, (_, i) => Math.min(max, Math.max(min, angle + (start + i) * turn)));
}

export function inversePlanar(robot: RobotProject): InverseResult {
  const [x, y, targetZ] = robot.target;
  const [, b, c] = robot.joints;
  const l1 = b.xyz[0], l2 = c.xyz[0];
  const radius = Math.hypot(x, y);
  const minRadius = Math.abs(l1 - l2), maxRadius = l1 + l2;
  const deviation = Math.hypot(targetZ, Math.max(0, minRadius - radius, radius - maxRadius));
  if (deviation > 1e-9) return { solutions: [], message: 'Bersaglio fuori dallo spazio raggiungibile nel piano XY.', error: deviation };
  if (radius < 1e-9 && minRadius < 1e-9) {
    const solutions = equivalentAngles(Math.PI, b.min, b.max);
    return solutions.length
      ? { solutions: [[robot.q[0], solutions[0], 0]], message: 'Bersaglio all’origine: il primo giunto resta libero nei suoi limiti.', error: 0 }
      : { solutions: [], message: 'Il secondo giunto non può ripiegarsi entro i limiti.', error: 0 };
  }
  const cosine = (radius ** 2 - l1 ** 2 - l2 ** 2) / (2 * l1 * l2);
  const baseAngle = Math.acos(Math.max(-1, Math.min(1, cosine)));
  const [a] = robot.joints;
  const solutions: number[][] = [];
  for (const angle2 of [baseAngle, -baseAngle]) {
    const angle1 = Math.atan2(y, x) - Math.atan2(l2 * Math.sin(angle2), l1 + l2 * Math.cos(angle2));
    const aCandidates = equivalentAngles(angle1, a.min, a.max);
    const bCandidates = equivalentAngles(angle2, b.min, b.max);
    if (!aCandidates.length || !bCandidates.length) continue;
    const near = (items: number[], value: number) => items.reduce((best, item) =>
      Math.abs(item - value) < Math.abs(best - value) ? item : best);
    const solution = [near(aCandidates, robot.q[0]), near(bCandidates, robot.q[1]), 0];
    if (!solutions.some(known => known.every((value, i) => Math.abs(value - solution[i]) < 1e-8))) solutions.push(solution);
  }
  return { solutions, message: solutions.length ? 'Soluzioni analitiche nel piano XY.' : 'Bersaglio geometrico oltre i limiti articolari.', error: 0 };
}

function solve(a: Mat3, b: Vec3): Vec3 | undefined {
  const rows = a.map((row, i) => [...row, b[i]]);
  for (let i = 0; i < 3; i++) {
    let pivot = i;
    for (let j = i + 1; j < 3; j++) if (Math.abs(rows[j][i]) > Math.abs(rows[pivot][i])) pivot = j;
    [rows[i], rows[pivot]] = [rows[pivot], rows[i]];
    if (Math.abs(rows[i][i]) < 1e-12) return undefined;
    const divisor = rows[i][i];
    rows[i] = rows[i].map(value => value / divisor);
    for (let j = 0; j < 3; j++) {
      if (i !== j) {
        const factor = rows[j][i];
        rows[j] = rows[j].map((value, k) => value - rows[i][k] * factor);
      }
    }
  }
  return rows.map(row => row[3]) as Vec3;
}

export function inversePosition(robot: RobotProject): InverseResult {
  if (isPlanar2R(robot.joints)) return inversePlanar(robot);
  const { joints, target } = robot;
  const seeds = [
    robot.q,
    ...Array.from({ length: 12 }, (_, index) => joints.map((joint, j) =>
      clampJoint(joint, joint.min + (joint.max - joint.min) * (index === 0 ? 0.5 : ((index * (j + 3) * 0.61803398875) % 1))))),
  ];
  let best = Infinity;
  for (const seed of seeds) {
    let q = seed;
    for (let iteration = 0; iteration < 90; iteration++) {
      const offset = sub(target, forwardKinematics(joints, q).tip.position);
      const error = norm(offset);
      best = Math.min(best, error);
      if (error < 0.00001) return { solutions: [q], message: 'Posizione trovata con minimi quadrati smorzati.', error };
      const columns = positionJacobian(joints, q);
      const normal = identity.map((row, i) => row.map((unit, j) =>
        columns.reduce((sum, column) => sum + column[i] * column[j], unit * 0.0025))) as Mat3;
      const step = solve(normal, offset);
      if (!step) break;
      const rawChange = columns.map(column => dot(column, step));
      const maxChange = Math.max(...rawChange.map(Math.abs), 0);
      const scaleFactor = maxChange > 0.35 ? 0.35 / maxChange : 1;
      const change = rawChange.map(value => value * scaleFactor);
      let improved = false;
      for (const fraction of [1, 0.5, 0.25, 0.125]) {
        const next = q.map((value, i) => clampJoint(joints[i], value + change[i] * fraction));
        const residual = norm(sub(target, forwardKinematics(joints, next).tip.position));
        if (residual < error - 1e-10) {
          q = next;
          improved = true;
          break;
        }
      }
      if (!improved) break;
    }
  }
  return { solutions: [], message: 'Nessuna soluzione entro la tolleranza di 0,01 mm.', error: best };
}

export function interpolate(waypoints: Waypoint[], t: number): number[] | undefined {
  const first = waypoints[0], last = waypoints.at(-1);
  if (!first || !last) return undefined;
  if (t <= first.time) return [...first.q];
  if (t >= last.time) return [...last.q];
  const index = waypoints.findIndex(point => point.time >= t);
  const a = waypoints[index - 1], b = waypoints[index];
  const fraction = (t - a.time) / (b.time - a.time);
  return a.q.map((value, i) => value + (b.q[i] - value) * fraction);
}

export function createJoint(id: string, name: string, type: JointType, xyz: Vec3, axis: Vec3 = z): Joint {
  return {
    id, name, type, xyz, rpy: zero, axis,
    min: type === 'revolute' ? -Math.PI : type === 'prismatic' ? -1 : 0,
    max: type === 'revolute' ? Math.PI : type === 'prismatic' ? 1 : 0,
  };
}

export const robotPresets = {
  planar: (): RobotProject => decodeRobot({
    version: 1,
    joints: [
      createJoint('base', 'Spalla', 'revolute', [0, 0, 0]),
      createJoint('elbow', 'Gomito', 'revolute', [1, 0, 0]),
      createJoint('tool', 'Utensile', 'fixed', [1, 0, 0]),
    ],
    q: [-0.6, 1.55, 0],
    target: [1, 1, 0],
    waypoints: [{ time: 0, q: [-0.6, 1.55, 0] }, { time: 2, q: [0.65, 1.15, 0] }, { time: 4, q: [-0.6, 1.55, 0] }],
  }),
  spatial: (): RobotProject => decodeRobot({
    version: 1,
    joints: [
      createJoint('base', 'Base', 'revolute', [0, 0, 0]),
      createJoint('shoulder', 'Spalla', 'revolute', [0, 0, 0.6], [0, -1, 0]),
      createJoint('slider', 'Estensione', 'prismatic', [0.9, 0, 0], [1, 0, 0]),
      createJoint('tool', 'Utensile', 'fixed', [0.45, 0, 0]),
    ],
    q: [0.58, 0.4, 0.22, 0],
    target: [1, 0.5, 1],
    waypoints: [
      { time: 0, q: [0.58, 0.4, 0.22, 0] },
      { time: 2, q: [-0.35, 0.18, 0.4, 0] },
      { time: 4, q: [0.58, 0.4, 0.22, 0] },
    ],
  }),
};

