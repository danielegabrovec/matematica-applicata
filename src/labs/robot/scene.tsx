import { useEffect, useId, useRef, useState } from 'react';
import type { Ref, RefObject } from 'react';
import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import type { forwardKinematics, Vec3 } from './engine';

export type Kinematics = ReturnType<typeof forwardKinematics>;
type View = {
  renderer: T.WebGLRenderer; scene: T.Scene; camera: T.PerspectiveCamera;
  objects: T.Group; preset: (name: 'iso' | 'top', radius?: number) => void;
};
const axes = ['x', 'y', 'z'] as const;
const colors = [0xbf4d38, 0x2f815e, 0x2459c9];
export const world = ([x, y, z]: Vec3) => new T.Vector3(x, z, -y);

function dispose(group: T.Object3D) {
  group.traverse(item => {
    if (item instanceof T.Mesh || item instanceof T.Line) {
      item.geometry.dispose();
      const materials = Array.isArray(item.material) ? item.material : [item.material];
      materials.forEach(material => material.dispose());
    }
  });
  group.clear();
}

export function quat(rotation: Kinematics['tip']['rotation']) {
  const [a, b, c] = rotation;
  const matrix = new T.Matrix4().set(...a, 0, ...b, 0, ...c, 0, 0, 0, 0, 1);
  const q = new T.Quaternion().setFromRotationMatrix(matrix).normalize();
  return [q.x, q.y, q.z, q.w].map(value => q.w < 0 ? -value : value);
}

export function Scene2d({ pose, target, path, svgRef }: {
  pose: Kinematics; target: Vec3; path: Vec3[]; svgRef?: Ref<SVGSVGElement>
}) {
  const gridId = 'robot-plot-grid-' + useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const current: Vec3[] = [[0, 0, 0], ...pose.frames.map(frame => frame.position)];
  const extent = Math.max(1.15, ...[...current, ...path, target].flatMap(point => point.map(Math.abs)));
  const factor = 112 / extent;
  const project = ([x, y, z]: Vec3) => [310 + factor * (0.85 * x - 0.55 * y), 220 - factor * (0.31 * x + 0.47 * y + 0.85 * z)];
  const [tx, ty] = project(target);
  const [cx, cy] = project([0, 0, 0]);
  const drawPath = (points: Vec3[]) => points.map(point => project(point).join(',')).join(' ');
  return <svg ref={svgRef} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 620 366" role="img" aria-label="Proiezione del manipolatore, della traiettoria e del bersaglio" fontFamily="Arial, sans-serif">
    <defs><pattern id={gridId} width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#dce5f2" /></pattern></defs>
    <rect width="620" height="366" fill="#f4f8fe" />
    <rect width="620" height="366" fill={`url(#${gridId})`} />
    {axes.map((axis, i) => {
      const xyz: Vec3 = [0, 0, 0];
      xyz[i] = extent * 0.83;
      const [x, y] = project(xyz);
      const color = '#' + colors[i].toString(16).padStart(6, '0');
      return <g key={axis}><line x1={cx} y1={cy} x2={x} y2={y} stroke={color} strokeWidth="2" /><text x={x + 7} y={y - 3} fill={color}>{axis.toUpperCase()}</text></g>;
    })}
    <polyline points={drawPath(path)} fill="none" stroke="#6089ce" strokeDasharray="4 4" strokeWidth="2" />
    <polyline points={drawPath(current)} fill="none" stroke="#113a87" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
    {pose.frames.map((frame, i) => {
      const [x, y] = project(frame.position);
      return <g key={frame.joint.id}><circle cx={x} cy={y} r="8" fill={i === pose.frames.length - 1 ? '#fae9d5' : '#e4edff'} stroke="#194fd7" strokeWidth="2" /><text x={x + 12} y={y - 13} fill="#10244d" fontSize="13" fontWeight="700">{frame.joint.name}</text></g>;
    })}
    <circle cx={tx} cy={ty} r="8" fill="none" stroke="#c56530" strokeWidth="2" />
    <path d={`M ${tx-10} ${ty} H ${tx+10} M ${tx} ${ty-10} V ${ty+10}`} stroke="#c56530" strokeWidth="1.2" />
  </svg>;
}

function cylinder(a: T.Vector3, b: T.Vector3, radius: number, color: number) {
  const delta = b.clone().sub(a);
  if (delta.length() < 0.00001) return undefined;
  const mesh = new T.Mesh(
    new T.CylinderGeometry(radius, radius * 0.92, delta.length(), 24),
    new T.MeshStandardMaterial({ color, metalness: 0.26, roughness: 0.37 }),
  );
  mesh.position.copy(a).lerp(b, 0.5);
  mesh.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), delta.normalize());
  return mesh;
}

function solid(radius: number, color: number, torus = false) {
  return new T.Mesh(torus ? new T.TorusGeometry(radius * 1.27, radius * 0.16, 12, 48) : new T.SphereGeometry(radius, 24, 16),
    new T.MeshStandardMaterial({ color, metalness: 0.13, roughness: 0.38 }));
}

export function useRobotView(container: RefObject<HTMLDivElement | null>, pose: Kinematics, target: Vec3, path: Vec3[], active: string) {
  const view = useRef<View | null>(null);
  const [fallback, setFallback] = useState(false);
  const redraw = useRef<() => void>(() => {});

  useEffect(() => {
    const targetContainer = container.current;
    if (!targetContainer) return;
    let renderer: T.WebGLRenderer;
    try { renderer = new T.WebGLRenderer({ antialias: true, alpha: false }); }
    catch { setFallback(true); return; }
    setFallback(false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0xf1f6fd);
    renderer.domElement.setAttribute('role', 'img');
    renderer.domElement.setAttribute('aria-label', 'Visualizzazione tridimensionale del manipolatore');
    targetContainer.appendChild(renderer.domElement);

    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(43, 1, 0.01, 1400);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.maxDistance = 350;
    controls.minDistance = 0.11;
    const objects = new T.Group();
    scene.add(objects);
    scene.add(new T.HemisphereLight(0xffffff, 0xb9ccee, 2.4));
    const light = new T.DirectionalLight(0xfff5ea, 2.3);
    light.position.set(4, 6, -2);
    scene.add(light);

    const render = () => renderer.render(scene, camera);
    redraw.current = render;
    controls.addEventListener('change', render);
    const preset = (name: 'iso' | 'top', radius = 2.4) => {
      controls.target.set(0, radius * 0.25, 0);
      if (name === 'top') camera.position.set(0, radius * 2.35, radius * 0.005);
      else camera.position.set(radius * 1.05, radius * 0.93, radius * 1.42);
      controls.update();
      render();
    };
    preset('iso');
    const size = () => {
      const { width, height } = targetContainer.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      render();
    };
    const observer = new ResizeObserver(size);
    observer.observe(targetContainer);
    size();
    view.current = { renderer, scene, camera, objects, preset };
    return () => {
      observer.disconnect();
      controls.dispose();
      dispose(scene);
      renderer.dispose();
      renderer.domElement.remove();
      view.current = null;
      redraw.current = () => {};
    };
  }, [container]);

  useEffect(() => {
    const current = view.current;
    if (!current) return;
    const { objects } = current;
    dispose(objects);
    const radius = Math.max(1, ...pose.frames.map(frame => world(frame.position).length()));
    const end = pose.tip.position;
    const thickness = Math.max(0.026, radius * 0.026);
    const ground = new T.GridHelper(Math.max(6.5, radius * 4), 22, 0xb2c9e7, 0xd7e4f4);
    ground.position.y = -0.035;
    objects.add(ground);
    const platform = new T.Mesh(new T.CylinderGeometry(thickness * 2.15, thickness * 2.5, thickness * 0.7, 36),
      new T.MeshStandardMaterial({ color: 0x4f709d, roughness: 0.57 }));
    platform.position.set(0, -thickness * 0.35, 0);
    objects.add(platform);
    let prior = world([0, 0, 0]);
    for (const frame of pose.frames) {
      const position = world(frame.position);
      const chosen = frame.joint.id === active;
      const link = cylinder(prior, position, thickness, chosen ? 0x3170e7 : 0x19448c);
      if (link) objects.add(link);
      const connector = solid(thickness * 1.32, frame.joint.type === 'prismatic' ? 0xcf7d50 : chosen ? 0x3577f4 : 0x8db1e8);
      connector.position.copy(position);
      objects.add(connector);
      if (frame.joint.type !== 'fixed') {
        const marker = cylinder(position, position.clone().addScaledVector(world(frame.axis), thickness * 3.7), thickness * 0.17, chosen ? 0xe67d4e : 0x6390cf);
        if (marker) objects.add(marker);
      }
      prior = position;
    }
    const atTarget = world(target);
    const targetRing = solid(thickness, 0xe68958, true);
    targetRing.position.copy(atTarget);
    objects.add(targetRing);
    const targetCenter = solid(thickness * 0.29, 0xce6030);
    targetCenter.position.copy(atTarget);
    objects.add(targetCenter);
    if (path.length > 1) {
      const line = new T.Line(
        new T.BufferGeometry().setFromPoints(path.map(world)),
        new T.LineDashedMaterial({ color: 0x6b96d5, dashSize: thickness * 0.6, gapSize: thickness * 0.32 }),
      );
      line.computeLineDistances();
      objects.add(line);
    }
    const rotation = pose.tip.rotation;
    axes.forEach((_, i) => {
      const axis: Vec3 = [rotation[0][i], rotation[1][i], rotation[2][i]];
      const anchor = world(end);
      const marker = cylinder(anchor, anchor.clone().addScaledVector(world(axis), thickness * 5.1), thickness * 0.20, colors[i]);
      if (marker) objects.add(marker);
    });
    redraw.current();
  }, [pose, target, path, active]);
  return { view, fallback };
}

