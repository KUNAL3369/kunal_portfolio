import { useEffect, useRef } from 'react'
import * as THREE from 'three'

interface NodeSeed {
  base: THREE.Vector3
  phase: number
  speed: number
  scale: number
  color: THREE.Color
}

/**
 * Procedural 3D AI system topology rendered with Three.js InstancedMesh + LineSegments.
 * Lazy-loaded in Hero, pauses when offscreen or under prefers-reduced-motion, and degrades
 * cleanly if WebGL is unavailable.
 */
export default function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let renderer: THREE.WebGLRenderer | null = null
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return
    }

    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || window.innerHeight

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.05
    renderer.domElement.style.display = 'block'
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100)
    camera.position.set(0, 0.4, 10.5)

    // Subtle studio lighting
    const ambient = new THREE.AmbientLight(0xdbe4f0, 0.7)
    scene.add(ambient)

    const keyLight = new THREE.DirectionalLight(0x34d399, 1.4)
    keyLight.position.set(5, 6, 6)
    scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight(0x7c5cfc, 0.9)
    rimLight.position.set(-6, -3, 4)
    scene.add(rimLight)

    const group = new THREE.Group()
    group.position.set(1.6, 0, 0)
    scene.add(group)

    // Deterministic pseudo-random generator for reproducible topology
    let seed = 42
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296
      return seed / 4294967296
    }

    const palette = [
      new THREE.Color('#34D399'), // Emerald
      new THREE.Color('#22D3EE'), // Cyan
      new THREE.Color('#7C5CFC'), // Violet
      new THREE.Color('#94A3B8'), // Slate
    ]

    const NODE_COUNT = 40
    const nodes: NodeSeed[] = []
    for (let i = 0; i < NODE_COUNT; i++) {
      const theta = (i / NODE_COUNT) * Math.PI * 2 + rand() * 0.45
      const phi = Math.acos(2 * rand() - 1)
      const radius = 2.1 + rand() * 2.3
      const base = new THREE.Vector3(
        radius * Math.sin(phi) * Math.cos(theta),
        (radius * 0.72) * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta)
      )
      nodes.push({
        base,
        phase: rand() * Math.PI * 2,
        speed: 0.35 + rand() * 0.45,
        scale: 0.065 + rand() * 0.075,
        color: palette[i % palette.length],
      })
    }

    const nodeGeo = new THREE.IcosahedronGeometry(1, 1)
    const nodeMat = new THREE.MeshStandardMaterial({
      roughness: 0.32,
      metalness: 0.45,
    })
    const instanced = new THREE.InstancedMesh(nodeGeo, nodeMat, NODE_COUNT)
    const dummy = new THREE.Object3D()

    nodes.forEach((n, i) => {
      dummy.position.copy(n.base)
      dummy.scale.setScalar(n.scale)
      dummy.updateMatrix()
      instanced.setMatrixAt(i, dummy.matrix)
      instanced.setColorAt(i, n.color)
    })
    instanced.instanceMatrix.needsUpdate = true
    if (instanced.instanceColor) instanced.instanceColor.needsUpdate = true
    group.add(instanced)

    // Wireframe orbital rings
    const ringGeo = new THREE.TorusGeometry(3.2, 0.008, 8, 96)
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0.14,
    })
    const ring1 = new THREE.Mesh(ringGeo, ringMat)
    ring1.rotation.set(Math.PI * 0.38, Math.PI * 0.12, 0)
    group.add(ring1)

    const ring2Geo = new THREE.TorusGeometry(4.0, 0.007, 8, 96)
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.1,
    })
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat)
    ring2.rotation.set(-Math.PI * 0.25, Math.PI * 0.3, 0)
    group.add(ring2)

    // Edge connections between nearby nodes
    const edgePositions: number[] = []
    const MAX_DIST = 2.35
    for (let i = 0; i < NODE_COUNT; i++) {
      for (let j = i + 1; j < NODE_COUNT; j++) {
        if (nodes[i].base.distanceTo(nodes[j].base) < MAX_DIST) {
          edgePositions.push(
            nodes[i].base.x, nodes[i].base.y, nodes[i].base.z,
            nodes[j].base.x, nodes[j].base.y, nodes[j].base.z
          )
        }
      }
    }
    const lineGeo = new THREE.BufferGeometry()
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgePositions, 3))
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x64748b,
      transparent: true,
      opacity: 0.22,
    })
    const lines = new THREE.LineSegments(lineGeo, lineMat)
    group.add(lines)

    // Pointer inertia
    let targetX = 0
    let targetY = 0
    const onPointerMove = (e: PointerEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 0.45
      targetY = (e.clientY / window.innerHeight - 0.5) * 0.3
    }
    if (!reduced) {
      window.addEventListener('pointermove', onPointerMove, { passive: true })
    }

    // Pause rendering when offscreen
    let isVisible = true
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting
      },
      { threshold: 0.05 }
    )
    observer.observe(container)

    const onResize = () => {
      if (!container || !renderer) return
      const w = container.clientWidth || window.innerWidth
      const h = container.clientHeight || window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
      group.position.x = w < 1024 ? 0 : 1.6
    }
    onResize()
    const ro = new ResizeObserver(onResize)
    ro.observe(container)

    let raf = 0
    const clock = new THREE.Clock()

    const renderFrame = () => {
      if (!renderer) return
      const t = clock.getElapsedTime()

      if (!reduced && isVisible) {
        group.rotation.y += (targetX * 0.55 + t * 0.045 - group.rotation.y) * 0.04
        group.rotation.x += (-targetY * 0.4 - group.rotation.x) * 0.04
        ring1.rotation.z = t * 0.06
        ring2.rotation.z = -t * 0.045

        for (let i = 0; i < NODE_COUNT; i++) {
          const n = nodes[i]
          const offset = Math.sin(t * n.speed + n.phase) * 0.08
          dummy.position.set(n.base.x, n.base.y + offset, n.base.z)
          dummy.scale.setScalar(n.scale)
          dummy.updateMatrix()
          instanced.setMatrixAt(i, dummy.matrix)
        }
        instanced.instanceMatrix.needsUpdate = true
      }

      if (isVisible) {
        renderer.render(scene, camera)
      }
      if (!reduced) {
        raf = requestAnimationFrame(renderFrame)
      }
    }

    // Initial render + loop if motion allowed
    renderer.render(scene, camera)
    if (!reduced) {
      raf = requestAnimationFrame(renderFrame)
    }

    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onPointerMove)
      observer.disconnect()
      ro.disconnect()
      nodeGeo.dispose()
      nodeMat.dispose()
      ringGeo.dispose()
      ringMat.dispose()
      lineGeo.dispose()
      lineMat.dispose()
      if (renderer) {
        renderer.dispose()
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement)
        }
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-75"
    />
  )
}
