import { useEffect, useRef, useState } from 'react';
import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { downloadFile } from '../../lib/projects';
import { scale, type GraphProject, type GraphResult, type Point3 } from './engine';

export const colors = ['#225bd6', '#138977', '#8b51af', '#ae592c'];
const views: Record<string, Point3> = { 'Isometrica': [7.6,-9.4,6.5], 'Dall’alto': [0,-.001,12], 'Laterale': [0,-13,1.4] };
export type SurfaceResult = Extract<GraphResult, { mode: '3d' }>;

function line(points: Point3[], color: number) {
  const geometry = new T.BufferGeometry().setFromPoints(points.map((point) => new T.Vector3(...point)));
  return new T.Line(geometry, new T.LineBasicMaterial({ color }));
}
function dispose(group: T.Object3D) {
  group.traverse((object) => {
    if (!(object instanceof T.Mesh || object instanceof T.Line)) return;
    object.geometry.dispose();
    for (const material of Array.isArray(object.material) ? object.material : [object.material]) material.dispose();
  });
}
export default function Graph3D({ result, project }: { result: SurfaceResult; project: GraphProject }) {
  const viewport = useRef<HTMLDivElement>(null);
  const api = useRef<{ view: (name: string) => void; rotate: (key: string) => void; save: () => void } | null>(null);
  const stage = useRef<{ scene: T.Scene; content: T.Group; render: () => void } | null>(null);
  const [available, setAvailable] = useState(true);

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    let renderer: T.WebGLRenderer;
    try { renderer = new T.WebGLRenderer({ antialias: true }); }
    catch { setAvailable(false); return; }
    setAvailable(true);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    element.appendChild(renderer.domElement);
    renderer.domElement.setAttribute('aria-hidden', 'true');
    const camera = new T.PerspectiveCamera(37, 1, .1, 100);
    camera.up.set(0, 0, 1);
    camera.position.set(...views.Isometrica);
    const scene = new T.Scene();
    scene.background = new T.Color('#f7faff');
    scene.add(new T.AmbientLight('#e4efff', 2.85));
    const light = new T.DirectionalLight('#fff5e4', 2.4);
    light.position.set(-4,-5,8); scene.add(light);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0,0,-.3); controls.enablePan = false; controls.minDistance = 4; controls.maxDistance = 18; controls.update();
    const render = () => renderer.render(scene, camera);
    const change = render;
    controls.addEventListener('change', change);
    const grid = new T.GridHelper(7, 14, 0x7c9cc7, 0xd5e2f5);
    grid.rotation.x = Math.PI / 2; grid.position.z = -1.84; scene.add(grid);
    scene.add(line([[-3.5,-3.5,-1.82],[3.7,-3.5,-1.82]],0x9c5162),
      line([[-3.5,-3.5,-1.82],[-3.5,3.7,-1.82]],0x257966),
      line([[-3.5,-3.5,-1.82],[-3.5,-3.5,2]],0x2455a8));
    const content = new T.Group();
    scene.add(content);
    stage.current = { scene, content, render };
    const resize = () => {
      const width = element.clientWidth, height = element.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height; camera.updateProjectionMatrix();
      renderer.setSize(width,height); render();
    };
    const setView = (name: string) => { camera.position.set(...views[name]); controls.update(); change(); };
    const rotate = (key: string) => {
      const state = new T.Spherical().setFromVector3(new T.Vector3(camera.position.x, camera.position.z, camera.position.y));
      if (key === 'ArrowUp') state.phi -= .14;
      if (key === 'ArrowDown') state.phi += .14;
      if (key === 'ArrowLeft') state.theta += .14;
      if (key === 'ArrowRight') state.theta -= .14;
      state.makeSafe();
      const next = new T.Vector3().setFromSpherical(state);
      camera.position.set(next.x, next.z, next.y);
      controls.update(); change();
    };
    api.current = { view: setView, rotate, save: () => {
      render();
      renderer.domElement.toBlob((blob) => { if (blob) downloadFile('superficie.png', blob); }, 'image/png');
    } };
    const observer = new ResizeObserver(resize);
    observer.observe(element); resize();
    const lost = (event: Event) => { event.preventDefault(); setAvailable(false); };
    renderer.domElement.addEventListener('webglcontextlost', lost);
    return () => {
      api.current = null; stage.current = null; observer.disconnect(); controls.dispose();
      dispose(scene);
      renderer.domElement.removeEventListener('webglcontextlost', lost); renderer.dispose(); renderer.domElement.remove();
    };
  }, []);

  useEffect(() => {
    if (!stage.current) return;
    const { content, render } = stage.current;
    dispose(content);
    content.clear();
    const { steps, zMin, zMax } = result;
    const normalizeZ = (z: number) => -1.78 + 3.6 * scale(z, zMin, zMax);
    const dimension = steps + 1;
    for (const [index, surface] of result.surfaces.entries()) {
      if (!surface.faces.length) continue;
      const rgb = new T.Color(colors[index]);
      const positions: number[] = [], vertexColors: number[] = [];
      for (const [i, value] of surface.values.entries()) {
        positions.push(7 * (i % dimension) / steps - 3.5, 7 * Math.floor(i / dimension) / steps - 3.5,
          normalizeZ(Math.max(zMin, Math.min(zMax, value ?? zMin))));
        const ratio = scale(value ?? zMin, zMin, zMax);
        const shade = rgb.clone().lerp(new T.Color('#8be0ed'), Math.max(0, Math.min(.8, .12 + .52 * ratio)));
        vertexColors.push(...shade.toArray());
      }
      const geometry = new T.BufferGeometry();
      geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
      geometry.setAttribute('color', new T.Float32BufferAttribute(vertexColors, 3));
      geometry.setIndex(surface.faces);
      geometry.computeVertexNormals();
      content.add(new T.Mesh(geometry, new T.MeshLambertMaterial({
        vertexColors: true, side: T.DoubleSide, transparent: result.surfaces.length > 1, opacity: .89, depthWrite: result.surfaces.length === 1,
      })));
      const trace = new T.LineBasicMaterial({ color: '#255492', transparent: true, opacity: .18 });
      const strands: number[] = [];
      const sample = (i: number) => surface.values[i] !== null && surface.values[i]! >= zMin && surface.values[i]! <= zMax;
      function edge(i: number, j: number) {
        if (!sample(i) || !sample(j) || Math.abs(surface.values[i]! - surface.values[j]!) > (zMax-zMin) * .3) return;
        for (const k of [i,j]) strands.push(positions[k*3], positions[k*3+1], positions[k*3+2]+.015);
      }
      for (let k=0; k<dimension; k+=4) for (let n=0; n<steps; n++) {
        edge(k*dimension+n,k*dimension+n+1);
        edge(n*dimension+k,(n+1)*dimension+k);
      }
      const traceGeometry = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(strands,3));
      content.add(new T.LineSegments(traceGeometry, trace));
      const y = 7 * scale(project.cursorY, project.yMin, project.yMax) - 3.5;
      for (const segment of surface.slice) {
        const points: Point3[] = segment.filter(([,value]) => value >= zMin && value <= zMax)
          .map(([x,value]) => [7 * scale(x, project.xMin, project.xMax) - 3.5, y, normalizeZ(value) + .025]);
        if(points.length > 1) content.add(line(points, 0xffffff));
      }
      if (surface.value !== null && surface.value >= zMin && surface.value <= zMax) {
        const marker = new T.Mesh(new T.SphereGeometry(.083, 12, 8), new T.MeshBasicMaterial({color: '#142d60'}));
        marker.position.set(7 * scale(project.cursorX, project.xMin, project.xMax) - 3.5, y, normalizeZ(surface.value) + .04);
        content.add(marker);
      }
    }
    render();
  }, [result, project]);

  return <div className="graph-3d">
    <div ref={viewport} className="graph-three-view" tabIndex={available ? 0 : -1} role="region"
      aria-label="Superficie 3D. Trascina per ruotare, oppure usa i tasti freccia."
      onKeyDown={(event) => { if (event.key.startsWith('Arrow')) { event.preventDefault(); api.current?.rotate(event.key); } }} hidden={!available}/>
    {available ? <div className="lab-toolbar graph-camera">{Object.keys(views).map((name) => <button className="button secondary" key={name} onClick={() => api.current?.view(name)}>{name}</button>)}
      <button className="button secondary" onClick={() => api.current?.save()}>Esporta PNG</button><span className="graph-axes" aria-label="Assi della scena"><span>x</span><span>y</span><span>z</span></span></div>
      : <p className="notice">WebGL non è disponibile. Usa la mappa delle quote, la sezione e la tabella dei valori.</p>}
  </div>;
}
