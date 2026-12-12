import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import { ParametricGeometry } from 'three/examples/jsm/geometries/ParametricGeometry.js'

const clamp01 = (v) => Math.min(1, Math.max(0, v))
const ease = (t) => t * t * (3 - 2 * t)

/* =====================================================
   1) FLAT FOUR-POINT STAR  (Beyond section)
   Upright and flat — tips exactly up / down / left / right. It never rotates.
   ===================================================== */
function makeStarGeometry() {
  const k = 0.18 // how pinched the star is (smaller = thinner arms)
  const s = new THREE.Shape()
  s.moveTo(1, 0)
  s.quadraticCurveTo(k, k, 0, 1)
  s.quadraticCurveTo(-k, k, -1, 0)
  s.quadraticCurveTo(-k, -k, 0, -1)
  s.quadraticCurveTo(k, -k, 1, 0)
  return new THREE.ShapeGeometry(s, 96)
}

function makeGlowTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const ctx = c.getContext('2d')
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128)
  g.addColorStop(0, 'rgba(176,132,255,0.95)')
  g.addColorStop(0.3, 'rgba(120,70,235,0.5)')
  g.addColorStop(0.62, 'rgba(70,30,160,0.16)')
  g.addColorStop(1, 'rgba(40,10,100,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 256, 256)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function StarScene({ state }) {
  const mesh = useRef()
  const glow = useRef()
  const group = useRef()
  const geo = useMemo(makeStarGeometry, [])
  const tex = useMemo(makeGlowTexture, [])

  useFrame(() => {
    const { pin = 0 } = state.current

    // pin progress 0 -> 1, measured from the reference video
    const appear = ease(clamp01((pin - 0.06) / 0.1))                       // dim + tiny -> bright (4.15s - 4.3s)
    const u = clamp01((pin - 0.16) / 0.69)
    const base = 0.18 + appear * 0.12 + 0.2 * (1 - Math.pow(1 - u, 2.2))    // 0.18 -> 0.30 -> 0.50, slow
    const q = clamp01((pin - 0.85) / 0.13)                                  // explosion (5.5s - 5.77s)
    const s = q > 0 ? 0.5 * Math.exp(2.64 * Math.pow(q, 1.1)) : base       // x1.7 every ~0.065s, up to ~7

    group.current.scale.setScalar(s)           // no rotation at all: it stays perfectly upright
    mesh.current.material.opacity = 0.4 + appear * 0.6
    glow.current.material.opacity = appear * 0.8
    glow.current.visible = appear > 0.01
  })

  return (
    <group ref={group}>
      <mesh ref={mesh} geometry={geo}>
        <meshBasicMaterial color="#ffffff" transparent toneMapped={false} />
      </mesh>
      <mesh ref={glow} position={[0, 0, -0.05]} scale={3.4}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial map={tex} transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </mesh>
    </group>
  )
}

/* =====================================================
   2) CHROME SHARD  (Final CTA)
   A thin astroid-shaped solid (four cusped arms), with a saddle bend + twist.
   ===================================================== */
const sp = (w, m) => Math.sign(w) * Math.pow(Math.abs(w), m)

function shardFn(u, v, target) {
  const U = u * Math.PI * 2
  const V = (v - 0.5) * Math.PI
  const cv = Math.cos(V)
  const x = cv * sp(Math.cos(U), 3)
  const y = cv * sp(Math.sin(U), 3)
  const z = 0.2 * Math.sin(V)
  const r = Math.hypot(x, y)
  const bend = 0.34 * (x * x - y * y) // arms alternately bend up / down
  const tw = 0.7 * r                  // twist increases towards the tips
  const c = Math.cos(tw), s = Math.sin(tw)
  const S = 1.55
  target.set((x * c - y * s) * S, (x * s + y * c) * S, (z + bend) * S)
}

function ShardScene({ state }) {
  const group = useRef()
  const geo = useMemo(() => new ParametricGeometry(shardFn, 220, 110), [])
  const { viewport } = useThree()
  const narrow = viewport.width / viewport.height < 0.95

  useFrame(({ clock, pointer }) => {
    const t = clock.elapsedTime
    const { enter = 1, progress = 0 } = state.current
    const s = (0.55 + 0.45 * ease(enter)) * (narrow ? 0.7 : 1)

    group.current.scale.setScalar(s)
    group.current.position.set(
      narrow ? 0 : viewport.width * 0.2,
      (narrow ? -viewport.height * 0.2 : 0) + Math.sin(t * 0.8) * 0.08,
      0
    )
    group.current.rotation.set(
      -0.35 + Math.sin(t * 0.4) * 0.12 + pointer.y * 0.2 + progress * 0.6,
      t * 0.28 + progress * Math.PI * 0.9 + pointer.x * 0.3 + (1 - enter) * 1.4,
      0.55 + Math.sin(t * 0.3) * 0.08
    )
  })

  return (
    <>
      <ambientLight intensity={0.35} />
      <pointLight position={[-3, 2, 3]} intensity={30} color="#a56bff" />
      <group ref={group}>
        <mesh geometry={geo}>
          <meshPhysicalMaterial
            color="#cfc3ee" metalness={1} roughness={0.14}
            clearcoat={1} clearcoatRoughness={0.08}
            iridescence={0.35} iridescenceIOR={1.4}
            envMapIntensity={1.4} side={THREE.DoubleSide}
          />
        </mesh>
      </group>
      {/* procedural studio lights -> no network / HDR download needed */}
      <Environment resolution={256} frames={1}>
        <color attach="background" args={['#0d0420']} />
        <Lightformer form="rect" intensity={5} color="#ffffff" position={[0, 4, 4]} scale={[12, 2.5, 1]} />
        <Lightformer form="rect" intensity={3} color="#a875ff" position={[-5, 0, 2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} />
        <Lightformer form="rect" intensity={2.5} color="#ff8fe8" position={[5, -1, 2]} rotation-y={-Math.PI / 2} scale={[8, 2, 1]} />
        <Lightformer form="ring" intensity={4} color="#ffffff" position={[0, 0, -5]} scale={6} />
        <Lightformer form="rect" intensity={1.5} color="#7ad6ff" position={[0, -4, 2]} scale={[10, 1.5, 1]} />
      </Environment>
    </>
  )
}

/* =====================================================
   Public component
   variant: 'star' | 'shard'
   ===================================================== */
export default function ThreeDObject({ variant = 'shard', stateRef, active = true, className = '' }) {
  return (
    <Canvas
      className={className}
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true }}
      camera={{ position: [0, 0, 6], fov: 35 }}
      eventSource={document.getElementById('root')}
      eventPrefix="client"
    >
      {variant === 'star' ? <StarScene state={stateRef} /> : <ShardScene state={stateRef} />}
    </Canvas>
  )
}