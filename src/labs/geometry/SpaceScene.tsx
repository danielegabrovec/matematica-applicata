import { useEffect, useRef, useState } from 'react'
import { Box, Camera, MoveUpRight } from 'lucide-react'
import {
  AmbientLight, ArrowHelper, BufferGeometry, Color, DirectionalLight, DoubleSide, GridHelper, Group, Line,
  LineBasicMaterial, Mesh, MeshBasicMaterial, MeshStandardMaterial, OrthographicCamera, PlaneGeometry, Scene,
  SphereGeometry, Vector3, WebGLRenderer,
} from 'three'
import type { Material, Object3D } from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { downloadFile } from '../../lib/projects'
import { describeSpatial, objectColors } from './model'
import type { SpatialObject } from './model'

type View = 'iso' | 'xy' | 'xz' | 'yz'
const positions: Record<View, [number, number, number]> = {
  iso: [1.4, -1.4, 1.4], xy: [0, 0, 2.4], xz: [0, -2.4, 0], yz: [2.4, 0, 0],
}

function disposeObject(object: Object3D) {
  object.traverse(child => {
    const drawable = child as Mesh
    drawable.geometry?.dispose()
    if (Array.isArray(drawable.material)) drawable.material.forEach(material => material.dispose())
    else (drawable.material as Material | undefined)?.dispose()
  })
}

function buildScene(objects: SpatialObject[], extent: number, selected: string) {
  const group = new Group()
  const grid = new GridHelper(extent * 2, 16, 0xafc6e9, 0xdce8f7)
  grid.rotation.x = Math.PI / 2
  group.add(grid)
  const vectors = [new Vector3(1, 0, 0), new Vector3(0, 1, 0), new Vector3(0, 0, 1)]
  const axisColors = [0x194fd7, 0x07836e, 0xc65a24]
  vectors.forEach((direction, index) => {
    const length = extent * .94
    group.add(new ArrowHelper(direction, new Vector3(), length, axisColors[index], length * .05, length * .025))
  })
  objects.forEach((object, index) => {
    const active = object.id === selected
    const color = objectColors[index % objectColors.length]
    const anchor = new Vector3(...object.coordinates)
    const direction = new Vector3(...object.direction)
    const length = direction.length()
    const sphere = new Mesh(
      new SphereGeometry(extent * (active ? .029 : .014), 16, 12),
      new MeshStandardMaterial({ color, roughness: .6 }),
    )
    sphere.position.copy(anchor)
    group.add(sphere)
    if (object.kind === 'point' || length <= 1e-9) return
    direction.normalize()
    if (object.kind === 'vector') {
      group.add(new ArrowHelper(direction, anchor, length, color, Math.min(length * .23, extent * .15), extent * .045))
    } else if (object.kind === 'line') {
      const endpoints = [anchor.clone().addScaledVector(direction, -extent * 1.2), anchor.clone().addScaledVector(direction, extent * 1.2)]
      group.add(new Line(new BufferGeometry().setFromPoints(endpoints), new LineBasicMaterial({ color, transparent: true, opacity: active ? 1 : .72 })))
    } else {
      const half = extent * .72
      const plane = new Mesh(new PlaneGeometry(2 * half, 2 * half), new MeshBasicMaterial({
        color, transparent: true, opacity: active ? .35 : .23, side: DoubleSide, depthWrite: false,
      }))
      plane.position.copy(anchor)
      plane.quaternion.setFromUnitVectors(new Vector3(0, 0, 1), direction)
      const outline = [
        new Vector3(-half, -half, 0), new Vector3(half, -half, 0),
        new Vector3(half, half, 0), new Vector3(-half, half, 0), new Vector3(-half, -half, 0),
      ]
      const border = new Line(new BufferGeometry().setFromPoints(outline), new LineBasicMaterial({ color, transparent: true, opacity: .65 }))
      plane.add(border)
      group.add(plane)
    }
  })
  return group
}

export default function SpaceScene({ objects, selected, extent }: { objects: SpatialObject[]; selected: string; extent: number }) {
  const element = useRef<HTMLDivElement>(null)
  const runtime = useRef<{
    setScene: (objects: SpatialObject[], extent: number, selected: string) => void
    setView: (view: View, extent: number) => void
    scale: (factor: number) => void
    capture: () => void
  }>(null)
  const [view, setView] = useState<View>('iso')
  const [fallback, setFallback] = useState(false)
  const [notice, setNotice] = useState('')
  useEffect(() => {
    const parent = element.current
    if (!parent) return
    let renderer: WebGLRenderer
    try {
      renderer = new WebGLRenderer({ antialias: true, preserveDrawingBuffer: true })
    } catch {
      setFallback(true)
      return
    }
    const scene = new Scene()
    scene.background = new Color('#f2f8ff')
    scene.add(new AmbientLight(0xffffff, 2.0))
    const sunlight = new DirectionalLight(0xffffff, 2)
    sunlight.position.set(4, -2, 8)
    scene.add(sunlight)
    const camera = new OrthographicCamera(-1, 1, 1, -1, .005, 250_000)
    camera.up.set(0, 0, 1)
    parent.appendChild(renderer.domElement)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7))
    renderer.domElement.setAttribute('aria-hidden', 'true')
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.minDistance = .05
    controls.maxDistance = 400_000
    controls.minZoom = .05
    controls.maxZoom = 30
    const render = () => renderer.render(scene, camera)
    controls.addEventListener('change', render)
    let frameExtent = extent
    const size = () => {
      const width = parent.clientWidth
      const height = parent.clientHeight
      if (!width || !height) return
      renderer.setSize(width, height)
      const aspect = width / height
      const y = frameExtent * 1.22 / Math.min(1, aspect)
      camera.left = -y * aspect
      camera.right = y * aspect
      camera.top = y
      camera.bottom = -y
      camera.updateProjectionMatrix()
      render()
    }
    const resize = new ResizeObserver(size)
    resize.observe(parent)
    let model: Group | undefined
    const lostContext = (event: Event) => {
      event.preventDefault()
      setFallback(true)
    }
    renderer.domElement.addEventListener('webglcontextlost', lostContext)
    runtime.current = {
      setScene(items, range, current) {
        if (model) {
          scene.remove(model)
          disposeObject(model)
        }
        model = buildScene(items, range, current)
        scene.add(model)
        render()
      },
      setView(kind, range) {
        frameExtent = range
        camera.zoom = 1
        camera.up.set(0, kind === 'xy' ? 1 : 0, kind === 'xy' ? 0 : 1)
        camera.position.set(...positions[kind]).multiplyScalar(range)
        controls.target.set(0, 0, 0)
        controls.update()
        size()
      },
      scale(factor) {
        camera.zoom = Math.max(controls.minZoom, Math.min(controls.maxZoom, camera.zoom / factor))
        camera.updateProjectionMatrix()
        render()
      },
      capture() {
        render()
        renderer.domElement.toBlob(blob => {
          if (blob) downloadFile('costruzione-spaziale.png', blob)
          else setNotice('Impossibile esportare l’immagine 3D.')
        }, 'image/png')
      },
    }
    size()
    return () => {
      resize.disconnect()
      controls.dispose()
      renderer.domElement.removeEventListener('webglcontextlost', lostContext)
      if (model) disposeObject(model)
      renderer.dispose()
      renderer.domElement.remove()
      runtime.current = null
    }
  }, [])

  useEffect(() => { runtime.current?.setScene(objects, extent, selected) }, [objects, extent, selected])
  useEffect(() => { runtime.current?.setView(view, extent) }, [view, extent])

  return <div className="geo-space">
    <div className="geo-view-buttons" role="group" aria-label="Punto di vista tridimensionale">
      {(['iso', 'xy', 'xz', 'yz'] as const).map(key => <button key={key} type="button" className="button secondary" aria-pressed={view === key}
        disabled={fallback} onClick={() => { setView(key); runtime.current?.setView(key, extent) }}>
        {key === 'iso' ? 'Isometrica' : key.toUpperCase()}
      </button>)}
      <button type="button" className="button secondary" disabled={fallback} onClick={() => runtime.current?.scale(.75)} aria-label="Ingrandisci vista 3D">+</button>
      <button type="button" className="button secondary" disabled={fallback} onClick={() => runtime.current?.scale(1.33)} aria-label="Riduci vista 3D">−</button>
      <button type="button" className="button secondary" disabled={fallback} onClick={() => runtime.current?.capture()}>
        <Camera size={15} aria-hidden="true" /> PNG
      </button>
    </div>
    <div ref={element} className="geo-viewport-3d" role="img" aria-label="Costruzione tridimensionale. Coordinate e misure nella tabella sottostante.">
      {fallback && <div className="geo-fallback"><Box size={35} aria-hidden="true" /><p>Il motore grafico 3D non è disponibile. Usa le coordinate e le equazioni qui sotto.</p>
        <p>{objects.filter(object => describeSpatial(object).values.length).map(object => object.name).join(', ')}</p></div>}
    </div>
    <p className="geo-axis-legend"><MoveUpRight size={15} aria-hidden="true" /> <span className="geo-x">x</span> <span className="geo-y">y</span> <span className="geo-z">z</span>
      {!fallback && <span className="muted">Trascina per ruotare. I pulsanti impostano viste e ingrandimento.</span>}</p>
    {notice && <p role="status">{notice}</p>}
  </div>
}
