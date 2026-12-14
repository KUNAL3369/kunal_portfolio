import { useEffect, useRef } from 'react'
import * as THREE from 'three'

type OrbitNode = {
  id: string
  color: string
  size?: number
}

const DEFAULT_ORBIT_NODES: OrbitNode[] = [
  { id: 'changeguard', color: '#b15f2c' },
  { id: 'opsbridge', color: '#d97706' },
  { id: 'aigateway', color: '#14b8a6' },
  { id: 'evals', color: '#ca8a04' },
]

/**
 * Rotating wireframe icosahedron core, faceted inner core, orbiting nodes on a
 * horizontal ring, and drifting particle starfield — adapted from the Control
 * Plane login scene. Honors `prefers-reduced-motion` and cleans up all WebGL
 * resources on unmount.
 */
export default function HeroCanvas() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x0a0a0a, 0.025)

    const width = mount.clientWidth || window.innerWidth
    const height = Math.max(mount.clientHeight || window.innerHeight, 1)

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100)
    camera.position.set(0, 0.5, 10)

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'low-power',
      })
    } catch {
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height)
    renderer.domElement.style.position = 'absolute'
    renderer.domElement.style.inset = '0'
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.pointerEvents = 'none'
    mount.appendChild(renderer.domElement)

    const group = new THREE.Group()
    group.position.set(width >= 1024 ? 1.15 : 0, 0.05, 0)
    scene.add(group)

    // --- drifting particle starfield ---
    const count = 700
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 44
      positions[i * 3 + 1] = (Math.random() - 0.5) * 26
      positions[i * 3 + 2] = (Math.random() - 0.5) * 32 - 4
    }
    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const pMat = new THREE.PointsMaterial({
      color: 0xe8a35e,
      size: 0.045,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    })
    const points = new THREE.Points(pGeo, pMat)
    group.add(points)

    // --- rotating wireframe core ---
    const coreGeo = new THREE.IcosahedronGeometry(1.55, 1)
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xcf8047,
      wireframe: true,
      transparent: true,
      opacity: 0.52,
    })
    const core = new THREE.Mesh(coreGeo, coreMat)
    group.add(core)

    // --- inner faceted core ---
    const innerGeo = new THREE.IcosahedronGeometry(0.55, 0)
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xf5efe7,
      transparent: true,
      opacity: 0.78,
    })
    const inner = new THREE.Mesh(innerGeo, innerMat)
    group.add(inner)

    // --- orbiting nodes & ring ---
    const nodeGroup = new THREE.Group()
    const lineMat = new THREE.LineBasicMaterial({
      color: 0xb15f2c,
      transparent: true,
      opacity: 0.42,
    })
    const ringRadius = 3.7
    const ringY = -0.25
    const nodeCount = Math.max(DEFAULT_ORBIT_NODES.length, 1)

    DEFAULT_ORBIT_NODES.forEach((node, i) => {
      const angle = (i / nodeCount) * Math.PI * 2 - Math.PI / 2
      const x = Math.cos(angle) * ringRadius
      const z = Math.sin(angle) * ringRadius

      const sphere = new THREE.Mesh(
        new THREE.SphereGeometry(node.size ?? 0.22, 16, 16),
        new THREE.MeshBasicMaterial({
          color: new THREE.Color(node.color),
          transparent: true,
          opacity: 0.95,
        })
      )
      sphere.position.set(x, ringY, z)
      sphere.userData = { id: node.id, phase: i * 1.7, baseScale: node.size ?? 0.22 }
      nodeGroup.add(sphere)

      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, ringY, 0),
        sphere.position.clone(),
      ])
      nodeGroup.add(new THREE.Line(lineGeo, lineMat))
    })

    const ringGeo = new THREE.TorusGeometry(ringRadius, 0.008, 8, 90)
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xd9a05b,
      transparent: true,
      opacity: 0.55,
    })
    const ringMesh = new THREE.Mesh(ringGeo, ringMat)
    ringMesh.rotation.x = Math.PI / 2
    ringMesh.position.y = ringY
    nodeGroup.add(ringMesh)

    group.add(nodeGroup)

    const clock = new THREE.Clock()
    let rafId = 0

    function animate() {
      rafId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()

      core.rotation.y = t * 0.12
      core.rotation.x = t * 0.055
      inner.rotation.y = -t * 0.32
      inner.position.y = Math.sin(t * 0.8) * 0.12
      points.rotation.y = t * 0.02

      nodeGroup.children.forEach((child) => {
        const mesh = child as THREE.Mesh
        const phase = mesh.userData?.phase
        if (phase === undefined) return
        mesh.position.y = ringY + Math.sin(t * 0.9 + phase) * 0.18
        const scale = 0.9 + 0.16 * Math.sin(t * 1.4 + phase)
        mesh.scale.setScalar(scale)
      })
      nodeGroup.rotation.y = t * 0.05

      renderer.render(scene, camera)
    }

    function onResize() {
      if (!mount) return
      const w = mount.clientWidth || window.innerWidth
      const h = Math.max(mount.clientHeight || window.innerHeight, 1)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      group.position.x = w >= 1024 ? 1.15 : 0
      renderer.setSize(w, h)
    }

    const ro = new ResizeObserver(onResize)
    ro.observe(mount)

    if (reduceMotion) {
      renderer.render(scene, camera)
    } else {
      animate()
    }

    return () => {
      ro.disconnect()
      cancelAnimationFrame(rafId)
      renderer.dispose()
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh
        if (mesh.geometry) mesh.geometry.dispose()
        const mat = mesh.material as THREE.Material | THREE.Material[] | undefined
        if (Array.isArray(mat)) {
          mat.forEach((m) => m.dispose())
        } else {
          mat?.dispose()
        }
      })
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    />
  )
}
