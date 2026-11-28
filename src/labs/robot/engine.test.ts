import { describe, expect, it } from 'vitest';
import {
  createJoint, decodeRobot, forwardKinematics, interpolate, inversePosition,
  positionJacobian, rankColumns, robotPresets,
} from './engine';
import type { Vec3 } from './engine';

function expectVector(actual: number[], expected: number[], digits = 8) {
  expected.forEach((value, i) => expect(actual[i]).toBeCloseTo(value, digits));
}

describe('Cinematica robotica', () => {
  it('riproduce pose 2R note e distingue la configurazione distesa', () => {
    const { joints } = robotPresets.planar();
    expectVector(forwardKinematics(joints, [0, 0, 0]).tip.position, [2, 0, 0]);
    expectVector(forwardKinematics(joints, [Math.PI / 2, 0, 0]).tip.position, [0, 2, 0]);
    expectVector(forwardKinematics(joints, [0, Math.PI / 2, 0]).tip.position, [1, 1, 0]);
    expect(rankColumns(positionJacobian(joints, [0, 0, 0]))).toBe(1);
    expect(rankColumns(positionJacobian(joints, [0, Math.PI / 2, 0]))).toBe(2);
  });

  it('risolve entrambi i rami planari, rispetta i limiti e segnala bersagli irraggiungibili', () => {
    const robot = robotPresets.planar();
    const result = inversePosition(robot);
    expect(result.solutions).toHaveLength(2);
    result.solutions.forEach(q => expectVector(forwardKinematics(robot.joints, q).tip.position, [1, 1, 0]));
    expect(inversePosition({ ...robot, target: [2.1, 0, 0] }).message).toMatch(/fuori/);
    const restricted = { ...robot, joints: robot.joints.map((joint, i) => i === 1 ? { ...joint, min: 0 } : joint) };
    expect(inversePosition(restricted).solutions).toHaveLength(1);
    expect(inversePosition({ ...robot, target: [0, 0, 0] }).message).toMatch(/resta libero/);
  });

  it('considera la rotazione locale prima di applicare la traslazione prismatica', () => {
    const joint = createJoint('s', 'Slitta', 'prismatic', [1, 0, 0], [1, 0, 0]);
    joint.rpy = [0, 0, Math.PI / 2];
    const { tip } = forwardKinematics([joint, createJoint('t', 'Utensile', 'fixed', [0.5, 0, 0])], [0.25, 0]);
    expectVector(tip.position, [1, 0.75, 0]);
  });

  it('confronta le colonne del Jacobiano spaziale con differenze finite centrate', () => {
    const { joints, q } = robotPresets.spatial();
    const jacobian = positionJacobian(joints, q);
    const h = 1e-5;
    for (let j = 0; j < joints.length; j++) {
      const lower = q.map((value, i) => i === j ? value - h : value);
      const upper = q.map((value, i) => i === j ? value + h : value);
      const a = forwardKinematics(joints, lower).tip.position;
      const b = forwardKinematics(joints, upper).tip.position;
      expectVector(jacobian[j], b.map((value, i) => (value - a[i]) / (2 * h)), 7);
    }
  });

  it('risolve una posizione spaziale entro 10 micrometri e mantiene le coordinate nei limiti', () => {
    const robot = robotPresets.spatial();
    const known = forwardKinematics(robot.joints, [1.13, -0.37, 0.58, 0]).tip.position;
    const { solutions, error } = inversePosition({ ...robot, target: known });
    expect(solutions).toHaveLength(1);
    expectVector(forwardKinematics(robot.joints, solutions[0]).tip.position, known, 4);
    expect(error).toBeLessThan(1e-5);
    expect(() => decodeRobot({ ...robot, q: solutions[0] })).not.toThrow();
    const unreachable: Vec3 = [10, 0, 10];
    expect(inversePosition({ ...robot, target: unreachable }).solutions).toHaveLength(0);
  });

  it('interpola nello spazio articolare e rifiuta traiettorie ordinate male', () => {
    const robot = robotPresets.planar();
    expectVector(interpolate(robot.waypoints, 1)!, [0.025, 1.35, 0]);
    expect(interpolate(robot.waypoints, -1)).toEqual(robot.waypoints[0].q);
    expect(() => decodeRobot({ ...robot, waypoints: [...robot.waypoints].reverse() })).toThrow(/crescenti/);
    expect(() => decodeRobot({ ...robot, q: [0, 0, 1] })).toThrow(/fuori dai limiti/);
    expect(() => decodeRobot({ ...robot, joints: robot.joints.map((joint, i) => i ? joint : { ...joint, axis: [0, 0, 0] }) })).toThrow(/lunghezza/);
  });
});

