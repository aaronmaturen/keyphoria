// ─────────────────────────────────────────────────────────────────────────────
// KeyboardScene — the Three.js canvas component
//
// Responsibilities:
//   - Initialize renderer, scene, camera, TrackballControls
//   - Maintain three independent mesh groups:
//       meshGroup     — SDF shell geometry (full keyboard body)
//       hitGroup      — invisible per-key proxy boxes for raycasting
//       highlightGroup— visible per-key wireframe boxes for selection UX
//   - Two-pass rendering: synchronous low-res → debounced high-res worker
//   - Raycasting on click → selectInstance dispatch
//   - Highlight visibility driven by selectedInstanceId
//
// NO geometry math. NO business logic. Pure rendering wiring.
// ─────────────────────────────────────────────────────────────────────────────

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { TrackballControls } from 'three/addons/controls/TrackballControls.js'
import { useStore } from '@/store'
import { SdfEngine } from '@/features/geometry'
import type { GeometryEngine } from '@/features/geometry'
import { thetaFromPosition }   from '@/features/geometry/defaultLayout'
import { getEffectivePosition } from '@/features/geometry/layoutTransform'

// Singleton engine — lives outside React lifecycle
const engine: GeometryEngine = new SdfEngine()

// Gulf lighting colours
const AMBIENT_COLOR = 0x1a3a5c
const RIM_COLOR     = 0xff7a28
const FILL_COLOR    = 0x0d2744

// ─────────────────────────────────────────────────────────────────────────────

export function KeyboardScene() {
  const containerRef     = useRef<HTMLDivElement>(null)
  const rendererRef      = useRef<THREE.WebGLRenderer | null>(null)
  const sceneRef         = useRef<THREE.Scene | null>(null)
  const cameraRef        = useRef<THREE.PerspectiveCamera | null>(null)
  const controlsRef      = useRef<TrackballControls | null>(null)
  const meshGroupRef     = useRef<THREE.Group | null>(null)
  const hitGroupRef      = useRef<THREE.Group | null>(null)
  const highlightGroupRef= useRef<THREE.Group | null>(null)
  const frameRef         = useRef<number | null>(null)
  const raycasterRef     = useRef(new THREE.Raycaster())

  // ── Store subscriptions ───────────────────────────────────────────────────
  const project            = useStore((s) => s.project)
  const instances          = useStore((s) => s.project.instances)
  const surface            = useStore((s) => s.project.surface)
  const layoutSettings     = useStore((s) => s.project.layoutSettings)
  const selectedInstanceId = useStore((s) => s.selectedInstanceId)
  const selectInstance     = useStore((s) => s.selectInstance)

  // Keep selectInstance and selectedInstanceId in refs so event handlers
  // (defined once in the scene init effect) never hold stale closures.
  const selectInstanceRef     = useRef(selectInstance)
  const selectedInstanceIdRef = useRef(selectedInstanceId)

  useEffect(() => { selectInstanceRef.current     = selectInstance      }, [selectInstance])
  useEffect(() => { selectedInstanceIdRef.current = selectedInstanceId  }, [selectedInstanceId])

  // ── Scene initialisation (runs once) ─────────────────────────────────────
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // ── Renderer ─────────────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.1
    container.appendChild(renderer.domElement)
    rendererRef.current = renderer

    // ── Scene ─────────────────────────────────────────────────────────────
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x121c21)   // gulf-950
    scene.fog = new THREE.FogExp2(0x121c21, 0.0025)
    sceneRef.current = scene

    const grid = new THREE.GridHelper(600, 30, 0x1a3a5c, 0x111e2e)
    grid.position.y = -140
    scene.add(grid)

    // ── Camera ───────────────────────────────────────────────────────────
    const aspect = container.clientWidth / container.clientHeight
    const camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 2000)
    camera.position.set(0, 160, 420)
    cameraRef.current = camera

    // ── TrackballControls — quaternion-based, no polar lock ───────────────
    const controls = new TrackballControls(camera, renderer.domElement)
    controls.rotateSpeed          = 2.5
    controls.zoomSpeed            = 1.2
    controls.panSpeed             = 0.8
    controls.minDistance          = 80
    controls.maxDistance          = 600
    controls.dynamicDampingFactor = 0.18
    controls.staticMoving         = false
    controls.target.set(0, 0, 0)
    controls.update()
    controlsRef.current = controls

    // ── Gulf lighting ─────────────────────────────────────────────────────
    scene.add(new THREE.AmbientLight(AMBIENT_COLOR, 2.0))

    const keyLight = new THREE.DirectionalLight(0xffffff, 4.0)
    keyLight.position.set(-80, 200, 150)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.set(2048, 2048)
    keyLight.shadow.camera.near   = 10
    keyLight.shadow.camera.far    = 800
    keyLight.shadow.camera.left   = -300
    keyLight.shadow.camera.right  = 300
    keyLight.shadow.camera.top    = 300
    keyLight.shadow.camera.bottom = -300
    scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight(RIM_COLOR, 3.0)
    rimLight.position.set(150, 120, -200)
    scene.add(rimLight)

    const fillLight = new THREE.DirectionalLight(FILL_COLOR, 1.2)
    fillLight.position.set(0, -150, 0)
    scene.add(fillLight)

    // ── Mesh groups ───────────────────────────────────────────────────────
    const meshGroup = new THREE.Group()
    const hitGroup  = new THREE.Group()
    const hlGroup   = new THREE.Group()

    scene.add(meshGroup)
    scene.add(hitGroup)
    scene.add(hlGroup)

    meshGroupRef.current      = meshGroup
    hitGroupRef.current       = hitGroup
    highlightGroupRef.current = hlGroup

    // ── Animation loop ────────────────────────────────────────────────────
    function animate() {
      frameRef.current = requestAnimationFrame(animate)
      controls.update()
      renderer.render(scene, camera)
    }
    animate()

    // ── Resize handler ────────────────────────────────────────────────────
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

    // ── Click / raycast handler ───────────────────────────────────────────
    // Distinguish click from drag by recording mousedown position.
    const mouseDownPos = { x: 0, y: 0 }

    function onMouseDown(e: MouseEvent) {
      mouseDownPos.x = e.clientX
      mouseDownPos.y = e.clientY
    }

    function onMouseClick(e: MouseEvent) {
      const dx = e.clientX - mouseDownPos.x
      const dy = e.clientY - mouseDownPos.y
      if (Math.sqrt(dx * dx + dy * dy) > 5) return  // it was a drag, not a click

      const rect   = renderer.domElement.getBoundingClientRect()
      const ndcX   = ((e.clientX - rect.left) / rect.width)  * 2 - 1
      const ndcY   = -((e.clientY - rect.top)  / rect.height) * 2 + 1
      const pointer = new THREE.Vector2(ndcX, ndcY)

      raycasterRef.current.setFromCamera(pointer, camera)

      const hg   = hitGroupRef.current
      const hits = hg
        ? raycasterRef.current.intersectObjects(hg.children, false)
        : []

      if (hits.length > 0) {
        const id = hits[0]!.object.userData['instanceId'] as string
        selectInstanceRef.current(id)
      } else {
        selectInstanceRef.current(null)
      }
    }

    renderer.domElement.addEventListener('mousedown', onMouseDown)
    renderer.domElement.addEventListener('click',     onMouseClick)

    return () => {
      resizeObserver.disconnect()
      renderer.domElement.removeEventListener('mousedown', onMouseDown)
      renderer.domElement.removeEventListener('click',     onMouseClick)
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)
      controls.dispose()
      renderer.dispose()
      container.removeChild(renderer.domElement)
      rendererRef.current      = null
      sceneRef.current         = null
      cameraRef.current        = null
      controlsRef.current      = null
      meshGroupRef.current     = null
      hitGroupRef.current      = null
      highlightGroupRef.current= null
    }
  }, [])

  // ── SDF shell mesh refresh ─────────────────────────────────────────────────
  // Pass 1: synchronous low-res preview — immediate
  // Pass 2: debounced 300ms worker call — replaces with high-res
  useEffect(() => {
    const meshGroup = meshGroupRef.current
    if (!meshGroup) return

    function clearGroup(g: THREE.Group) {
      while (g.children.length > 0) {
        const child = g.children[0]!
        if (child instanceof THREE.Mesh) {
          child.geometry.dispose()
          ;(Array.isArray(child.material)
            ? child.material
            : [child.material]
          ).forEach((m: THREE.Material) => m.dispose())
        }
        g.remove(child)
      }
    }

    function mountSdfMesh(triangles: Float32Array, isHighRes: boolean) {
      if (!meshGroup || triangles.length === 0) return
      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.BufferAttribute(triangles, 3))
      geo.computeVertexNormals()

      // High-res: gulf-600 (#5a8c9b) base — clearly visible on gulf-950 bg
      // Low-res:  muted preview tone while worker computes
      const solid = new THREE.Mesh(
        geo,
        new THREE.MeshPhongMaterial({
          color:       isHighRes ? 0x4a8fa6 : 0x2d6678,   // gulf-600-ish / gulf-700-ish
          emissive:    isHighRes ? 0x192f3c : 0x0e2230,   // dark teal — visible in shadow
          specular:    isHighRes ? 0x88d4e8 : 0x4a9ab8,   // bright cyan highlight
          shininess:   isHighRes ? 70       : 28,
          transparent: true,
          opacity:     isHighRes ? 0.93     : 0.85,
          side:        THREE.DoubleSide,
        }),
      )
      solid.castShadow = solid.receiveShadow = true
      meshGroup.add(solid)

      meshGroup.add(
        new THREE.Mesh(
          geo.clone(),
          new THREE.MeshBasicMaterial({
            color:       isHighRes ? 0x5ab4ca : 0x3a7a94,
            wireframe:   true,
            transparent: true,
            opacity:     isHighRes ? 0.14 : 0.32,
          }),
        ),
      )
    }

    // Pass 1 — synchronous preview (gulf-700-range, clearly above bg luminosity)
    clearGroup(meshGroup)
    const geos = engine.generatePreview(project)
    geos.forEach((geo) => {
      const solid = new THREE.Mesh(
        geo,
        new THREE.MeshPhongMaterial({
          color:       0x2d6678,   // gulf-700-ish — visible but muted (preview state)
          emissive:    0x0e2230,   // dark teal self-illumination
          specular:    0x4a9ab8,   // teal specular
          shininess:   28,
          transparent: true,
          opacity:     0.85,
          side:        THREE.DoubleSide,
        }),
      )
      solid.castShadow = solid.receiveShadow = true
      meshGroup.add(solid)
      meshGroup.add(
        new THREE.Mesh(
          geo.clone(),
          new THREE.MeshBasicMaterial({
            color: 0x3a7a94, wireframe: true, transparent: true, opacity: 0.32,
          }),
        ),
      )
    })

    // Pass 2 — debounced high-res worker (300ms after last change)
    const timerId = setTimeout(() => {
      engine.generatePrintMesh(project)
        .then((triangles) => {
          clearGroup(meshGroup)
          mountSdfMesh(triangles, true)
        })
        .catch(() => { /* keep low-res on worker failure */ })
    }, 300)

    return () => {
      clearTimeout(timerId)
      clearGroup(meshGroup)
    }
  }, [project])

  // ── Hit & highlight mesh rebuild ──────────────────────────────────────────
  // Runs when instances or surface changes (NOT on every full project change).
  useEffect(() => {
    const hitGroup = hitGroupRef.current
    const hlGroup  = highlightGroupRef.current
    if (!hitGroup || !hlGroup) return

    function clearGroup(g: THREE.Group) {
      while (g.children.length > 0) {
        const child = g.children[0]! as THREE.Object3D & {
          geometry?: THREE.BufferGeometry
          material?: THREE.Material | THREE.Material[]
        }
        child.geometry?.dispose()
        if (child.material) {
          ;(Array.isArray(child.material) ? child.material : [child.material])
            .forEach((m) => m.dispose())
        }
        g.remove(child)
      }
    }

    clearGroup(hitGroup)
    clearGroup(hlGroup)

    // Hit proxy material — invisible to renderer, still raycasted
    const hitMat = new THREE.MeshBasicMaterial()
    hitMat.visible = false

    // Highlight line material — shared, depthTest off so it renders on top
    const hlLineMat = new THREE.LineBasicMaterial({
      color:     0xff8833,   // Gulf orange accent
      depthTest: false,
    })

    const isSphere = surface.kind === 'sphere'

    instances.forEach((instance) => {
      // Use the layout-settings–aware position for all visual placement
      const pos   = getEffectivePosition(instance, layoutSettings)
      const theta = isSphere ? thetaFromPosition(pos.x, pos.z) : 0

      // ── Hit proxy — invisible box for raycasting ────────────────────────
      const hitGeo  = new THREE.BoxGeometry(18, 14.5, 14.5)
      const hitMesh = new THREE.Mesh(hitGeo, hitMat)
      hitMesh.position.set(pos.x, pos.y, pos.z)
      if (isSphere) hitMesh.rotation.y = theta
      hitMesh.userData = { instanceId: instance.id }
      hitGroup.add(hitMesh)

      // ── Highlight overlay — EdgesGeometry gives clean rectangle edges ───
      const hlBox    = new THREE.BoxGeometry(3, 16, 16)
      const hlEdges  = new THREE.EdgesGeometry(hlBox)
      hlBox.dispose()   // original box not needed — only the edge indices matter
      const hlLine   = new THREE.LineSegments(hlEdges, hlLineMat.clone())
      hlLine.position.set(pos.x, pos.y, pos.z)
      if (isSphere) hlLine.rotation.y = theta
      hlLine.userData = { instanceId: instance.id }
      hlLine.visible  = instance.id === selectedInstanceIdRef.current
      hlGroup.add(hlLine)
    })
  }, [instances, surface, layoutSettings])   // NOTE: intentionally excludes selectedInstanceId

  // ── Highlight visibility sync ─────────────────────────────────────────────
  // Updates mesh.visible on highlight meshes without rebuilding geometry.
  useEffect(() => {
    const hlGroup = highlightGroupRef.current
    if (!hlGroup) return
    hlGroup.children.forEach((child) => {
      child.visible = child.userData['instanceId'] === selectedInstanceId
    })
  }, [selectedInstanceId])

  return (
    <div
      ref={containerRef}
      style={{ width: '100%', height: '100%', overflow: 'hidden' }}
    />
  )
}
