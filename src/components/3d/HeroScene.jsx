import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { MeshDistortMaterial, Stars, Float } from '@react-three/drei'
import {
  EffectComposer,
  Bloom,
  Vignette,
  ChromaticAberration,
} from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import * as THREE from 'three'

/* ──────────────────────────────────────────────
   Particles — 4000 points distributed in sphere
   ────────────────────────────────────────────── */
function Particles({ count = 4000 }) {
  const points = useRef()

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const colorOptions = [
      new THREE.Color('#3b82f6'),
      new THREE.Color('#8b5cf6'),
      new THREE.Color('#06b6d4'),
      new THREE.Color('#ffffff'),
    ]

    for (let i = 0; i < count; i++) {
      const r = 2.5 + Math.random() * 7
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)

      const col = colorOptions[Math.floor(Math.random() * colorOptions.length)]
      colors[i * 3] = col.r
      colors[i * 3 + 1] = col.g
      colors[i * 3 + 2] = col.b
    }

    return { positions, colors }
  }, [count])

  useFrame(({ clock }) => {
    if (points.current) {
      points.current.rotation.y = clock.getElapsedTime() * 0.03
      points.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.02) * 0.1
    }
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

/* ──────────────────────────────────────────────
   Inner glow sphere (core)
   ────────────────────────────────────────────── */
function GlowCore() {
  const meshRef = useRef()

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    const t = clock.getElapsedTime()
    meshRef.current.rotation.x = t * 0.08
    meshRef.current.rotation.y = t * 0.12
  })

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1.05, 64, 64]} />
      <meshBasicMaterial color="#0f172a" transparent opacity={0.9} />
    </mesh>
  )
}

/* ──────────────────────────────────────────────
   Main distort sphere
   ────────────────────────────────────────────── */
function DistortSphere({ mouse }) {
  const meshRef = useRef()
  const groupRef = useRef()

  useFrame(({ clock }) => {
    if (!meshRef.current || !groupRef.current) return
    const t = clock.getElapsedTime()

    // Subtle breathing
    const s = 1 + Math.sin(t * 0.5) * 0.03
    meshRef.current.scale.setScalar(s)

    // Mouse parallax
    groupRef.current.rotation.y +=
      (mouse.current.x * 0.4 - groupRef.current.rotation.y) * 0.04
    groupRef.current.rotation.x +=
      (-mouse.current.y * 0.3 - groupRef.current.rotation.x) * 0.04
  })

  return (
    <group ref={groupRef}>
      <GlowCore />
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
        <mesh ref={meshRef}>
          <sphereGeometry args={[1.08, 128, 128]} />
          <MeshDistortMaterial
            color="#1e3a8a"
            distort={0.45}
            speed={2.5}
            roughness={0.05}
            metalness={0.9}
            emissive="#1d4ed8"
            emissiveIntensity={0.5}
          />
        </mesh>
      </Float>
    </group>
  )
}

/* ──────────────────────────────────────────────
   Orbiting rings
   ────────────────────────────────────────────── */
function OrbitRings() {
  const ring1 = useRef()
  const ring2 = useRef()
  const ring3 = useRef()

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (ring1.current) {
      ring1.current.rotation.z = t * 0.3
      ring1.current.rotation.x = Math.PI * 0.15
    }
    if (ring2.current) {
      ring2.current.rotation.z = -t * 0.2
      ring2.current.rotation.y = Math.PI * 0.25
    }
    if (ring3.current) {
      ring3.current.rotation.z = t * 0.15
      ring3.current.rotation.x = Math.PI * 0.35
    }
  })

  return (
    <>
      <mesh ref={ring1}>
        <torusGeometry args={[1.9, 0.004, 16, 200]} />
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.5} />
      </mesh>
      <mesh ref={ring2}>
        <torusGeometry args={[2.3, 0.003, 16, 200]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.4} />
      </mesh>
      <mesh ref={ring3}>
        <torusGeometry args={[1.6, 0.005, 16, 200]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.35} />
      </mesh>
    </>
  )
}

/* ──────────────────────────────────────────────
   Floating wireframe icosahedra
   ────────────────────────────────────────────── */
function FloatingGeometry() {
  const items = useMemo(
    () => [
      { pos: [-3.5, 1.2, -2], scale: 0.35, speed: 0.8, color: '#3b82f6' },
      { pos: [3.2, -1.5, -1.5], scale: 0.25, speed: 1.1, color: '#8b5cf6' },
      { pos: [-2.8, -2.2, -1], scale: 0.2, speed: 0.6, color: '#06b6d4' },
      { pos: [2.6, 2.4, -2.5], scale: 0.3, speed: 0.9, color: '#a855f7' },
      { pos: [0.5, 3.2, -2], scale: 0.15, speed: 1.3, color: '#60a5fa' },
    ],
    [],
  )

  return (
    <>
      {items.map((item, i) => (
        <FloatingMesh key={i} {...item} offset={i * 1.2} />
      ))}
    </>
  )
}

function FloatingMesh({ pos, scale, speed, color, offset }) {
  const meshRef = useRef()

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    const t = clock.getElapsedTime() * speed + offset
    meshRef.current.position.y = pos[1] + Math.sin(t * 0.7) * 0.3
    meshRef.current.rotation.x = t * 0.4
    meshRef.current.rotation.y = t * 0.5
    meshRef.current.rotation.z = t * 0.3
  })

  return (
    <mesh ref={meshRef} position={pos} scale={scale}>
      <icosahedronGeometry args={[1, 1]} />
      <meshBasicMaterial color={color} wireframe transparent opacity={0.5} />
    </mesh>
  )
}

/* ──────────────────────────────────────────────
   Dynamic Lights
   ────────────────────────────────────────────── */
function DynamicLights({ mouse }) {
  const blueLight = useRef()
  const purpleLight = useRef()

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (blueLight.current) {
      blueLight.current.position.x = Math.sin(t * 0.5) * 4 + mouse.current.x * 2
      blueLight.current.position.y = Math.cos(t * 0.3) * 3 + mouse.current.y * 2
    }
    if (purpleLight.current) {
      purpleLight.current.position.x =
        Math.cos(t * 0.4) * 4 - mouse.current.x * 2
      purpleLight.current.position.y =
        Math.sin(t * 0.6) * 3 - mouse.current.y * 2
    }
  })

  return (
    <>
      <ambientLight intensity={0.15} />
      <pointLight
        ref={blueLight}
        color="#3b82f6"
        intensity={8}
        distance={12}
        position={[3, 3, 2]}
      />
      <pointLight
        ref={purpleLight}
        color="#8b5cf6"
        intensity={6}
        distance={10}
        position={[-3, -2, 2]}
      />
      <pointLight
        color="#06b6d4"
        intensity={4}
        distance={8}
        position={[0, -3, 4]}
      />
      <pointLight
        color="#ffffff"
        intensity={1.5}
        distance={6}
        position={[0, 0, 5]}
      />
    </>
  )
}

/* ──────────────────────────────────────────────
   Scene wrapper — reads mouse from parent
   ────────────────────────────────────────────── */
function Scene({ mouse }) {
  return (
    <>
      <DynamicLights mouse={mouse} />
      <Particles />
      <DistortSphere mouse={mouse} />
      <OrbitRings />
      <FloatingGeometry />
      <Stars
        radius={50}
        depth={60}
        count={3000}
        factor={4}
        saturation={0.4}
        fade
        speed={1}
      />
      <EffectComposer>
        <Bloom
          intensity={1.8}
          luminanceThreshold={0.15}
          luminanceSmoothing={0.9}
          blendFunction={BlendFunction.ADD}
        />
        <Vignette
          offset={0.3}
          darkness={0.7}
          blendFunction={BlendFunction.NORMAL}
        />
        <ChromaticAberration
          blendFunction={BlendFunction.NORMAL}
          offset={[0.0005, 0.0003]}
        />
      </EffectComposer>
    </>
  )
}

/* ──────────────────────────────────────────────
   Exported HeroScene component
   ────────────────────────────────────────────── */
export default function HeroScene({ mouse }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 50, near: 0.1, far: 100 }}
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        stencil: false,
      }}
      style={{ background: 'transparent' }}
    >
      <Scene mouse={mouse} />
    </Canvas>
  )
}
