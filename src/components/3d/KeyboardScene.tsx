// ─────────────────────────────────────────────────────────────────────────────
// KeyboardScene — the Three.js canvas component
//
// Responsibilities:
//   - Initialize renderer, scene, camera, TrackballControls
//   - Apply Gulf lighting setup
//   - Subscribe to project store and refresh preview meshes
//   - Delegate ALL geometry work to the geometry engine (no math here)
//
// Controls: TrackballControls — quaternion-based, no polar lock, full 360°
//   Left drag   → rotate
//   Right drag  → pan
//   Scroll      → zoom
// ─────────────────────────────────────────────────────────────────────────────

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { TrackballControls } from 'three/addons/controls/TrackballControls.js'
import { useStore } from '@/store'
import { SdfEngine } from '@/features/geometry'
import type { GeometryEngine } from '@/features/geometry'

// Singleton engine — lives outside React lifecycle
const engine: GeometryEngine = new SdfEngine()

// Gulf lighting colours
const AMBIENT_COLOR   = 0x1a3a5c  // cool blue ambient
const RIM_COLOR       = 0xff7a28  // warm orange rim
const FILL_COLOR      = 0x0d2744  // dark blue fill

export function KeyboardScene() {
  const containerRef = useRef<HTMLDivElement>(null)
  const rendererRef  = useRef<THREE.WebGLRenderer | null>(null)
  const sceneRef     = useRef<THREE.Scene | null>(null)
  const cameraRef    = useRef<THREE.PerspectiveCamera | null>(null)
  const controlsRef  = useRef<TrackballControls | null>(null)
  const meshGroupRef = useRef<THREE.Group | null>(null)
  const frameRef     = useRef<number | null>(null)

  const project = useStore((s) => s.project)

  // ── Scene initialisation ───────────────────────────────────────────────────
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.1
    container.appendChild(renderer.domElement)
    rendererRef.current = renderer

    // Scene — background matches gulf-950 oklch(0.22 0.018 226) = #121c21
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x121c21)
    scene.fog = new THREE.FogExp2(0x121c21, 0.0025)
    sceneRef.current = scene

    // Grid helper — gives spatial context
    const grid = new THREE.GridHelper(600, 30, 0x1a3a5c, 0x111e2e)
    grid.position.y = -140
    scene.add(grid)

    // Camera
    const aspect = container.clientWidth / container.clientHeight
    const camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 2000)
    camera.position.set(0, 160, 420)
    cameraRef.current = camera

    // Controls — TrackballControls: quaternion-based, no polar lock
    //
    // Unlike OrbitControls, TrackballControls never clamps the polar angle.
    // You can rotate freely past the top/bottom poles without hitting gimbal
    // lock. The trade-off is there's no fixed "up" axis, which is exactly
    // what a sculpting tool needs.
    const controls = new TrackballControls(camera, renderer.domElement)
    controls.rotateSpeed        = 2.5
    controls.zoomSpeed          = 1.2
    controls.panSpeed           = 0.8
    controls.minDistance        = 80
    controls.maxDistance        = 600
    controls.dynamicDampingFactor = 0.18  // inertia (0 = none, higher = less)
    controls.staticMoving       = false   // enable damping
    controls.target.set(0, 0, 0)
    controls.update()
    controlsRef.current = controls

    // ── Gulf lighting ──────────────────────────────────────────────────────
    // Ambient: cool blue — raised so dark surfaces stay legible
    const ambient = new THREE.AmbientLight(AMBIENT_COLOR, 2.0)
    scene.add(ambient)

    // Key light: bright neutral white from upper-front-left
    const keyLight = new THREE.DirectionalLight(0xffffff, 4.0)
    keyLight.position.set(-80, 200, 150)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.set(2048, 2048)
    keyLight.shadow.camera.near = 10
    keyLight.shadow.camera.far = 800
    keyLight.shadow.camera.left = -300
    keyLight.shadow.camera.right = 300
    keyLight.shadow.camera.top = 300
    keyLight.shadow.camera.bottom = -300
    scene.add(keyLight)

    // Rim light: warm orange from upper-back-right
    const rimLight = new THREE.DirectionalLight(RIM_COLOR, 3.0)
    rimLight.position.set(150, 120, -200)
    scene.add(rimLight)

    // Fill: subtle blue from below
    const fillLight = new THREE.DirectionalLight(FILL_COLOR, 1.2)
    fillLight.position.set(0, -150, 0)
    scene.add(fillLight)

    // ── Mesh group (content mounts here) ──────────────────────────────────
    const meshGroup = new THREE.Group()
    scene.add(meshGroup)
    meshGroupRef.current = meshGroup

    // ── Animation loop ────────────────────────────────────────────────────
    function animate() {
      frameRef.current = requestAnimationFrame(animate)
      controls.update()
      renderer.render(scene, camera)
    }
    animate()

    // ── Resize handler ────────────────────────────────────────────────────
    // TrackballControls tracks raw screen-space mouse positions, so it
    // must be notified of size changes via handleResize() or mouse
    // coordinates will drift.
    function onResize() {
      if (!container) return
      const w = container.clientWidth
      const h = container.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
      controls.handleResize()
    }

    const resizeObserver = new ResizeObserver(onResize)
    resizeObserver.observe(container)

    return () => {
      resizeObserver.disconnect()
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)
      controls.dispose()
      renderer.dispose()
      container.removeChild(renderer.domElement)
      rendererRef.current = null
      sceneRef.current = null
      cameraRef.current = null
      controlsRef.current = null
      meshGroupRef.current = null
    }
  }, [])

  // ── Mesh refresh when project changes ────────────────────────────────────
  useEffect(() => {
    const meshGroup = meshGroupRef.current
    if (!meshGroup) return

    // Track whether this effect is still current (avoid stale async updates)
    let cancelled = false

    function clearGroup() {
      if (!meshGroup) return
      while (meshGroup.children.length > 0) {
        const child = meshGroup.children[0]!
        if (child instanceof THREE.Mesh) {
          child.geometry.dispose()
          if (Array.isArray(child.material)) {
            child.material.forEach((m) => m.dispose())
          } else {
            child.material.dispose()
          }
        }
        meshGroup.remove(child)
      }
    }

    function addSdfMesh(triangles: Float32Array, isHighRes: boolean) {
      if (!meshGroup || triangles.length === 0) return

      const geometry = new THREE.BufferGeometry()
      geometry.setAttribute('position', new THREE.BufferAttribute(triangles, 3))
      geometry.computeVertexNormals()

      const solidMat = new THREE.MeshPhongMaterial({
        color:       0x0e3550,
        emissive:    0x081e30,
        specular:    isHighRes ? 0x3a8ad4 : 0x1e5f9e,
        shininess:   isHighRes ? 55 : 30,
        transparent: true,
        opacity:     0.88,
        side:        THREE.DoubleSide,
      })
      const solidMesh = new THREE.Mesh(geometry, solidMat)
      solidMesh.castShadow    = true
      solidMesh.receiveShadow = true
      meshGroup.add(solidMesh)

      // Wireframe overlay — lighter on high-res pass
      const wireMat = new THREE.MeshBasicMaterial({
        color:       0x2a7acc,
        wireframe:   true,
        transparent: true,
        opacity:     isHighRes ? 0.18 : 0.28,
      })
      meshGroup.add(new THREE.Mesh(geometry.clone(), wireMat))
    }

    // ── Pass 1: synchronous low-resolution preview (instant) ────────────────
    clearGroup()
    const previewGeos = engine.generatePreview(project)
    previewGeos.forEach((geo) => {
      // SdfEngine returns a BufferGeometry with a position attribute already
      const mat = new THREE.MeshPhongMaterial({
        color: 0x0e3550, emissive: 0x081e30, specular: 0x1e5f9e,
        shininess: 30, transparent: true, opacity: 0.88, side: THREE.DoubleSide,
      })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.castShadow = mesh.receiveShadow = true
      meshGroup.add(mesh)

      const wireMat = new THREE.MeshBasicMaterial({
        color: 0x2a7acc, wireframe: true, transparent: true, opacity: 0.28,
      })
      meshGroup.add(new THREE.Mesh(geo.clone(), wireMat))
    })

    // ── Pass 2: async high-resolution replacement from Worker ────────────────
    engine.generatePrintMesh(project)
      .then((triangles) => {
        if (cancelled) return
        clearGroup()
        addSdfMesh(triangles, true)
      })
      .catch(() => {
        // Worker failed — keep the low-res preview, don't crash
      })

    return () => {
      cancelled = true
      clearGroup()
    }
  }, [project])

  return (
    <div
      ref={containerRef}
      style={{ width: '100%', height: '100%', overflow: 'hidden' }}
    />
  )
}
