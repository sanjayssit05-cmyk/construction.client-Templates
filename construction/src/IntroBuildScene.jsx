import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows } from '@react-three/drei'
import { useEffect, useMemo, useRef } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'

const ease = value => {
  const x = THREE.MathUtils.clamp(value, 0, 1)
  return x * x * (3 - 2 * x)
}

function Floor({ index, elapsed }) {
  const group = useRef()
  const y = -1.25 + index * 0.48
  const start = 1.55 + index * 1.32
  useFrame(() => {
    const progress = ease((elapsed.current - start) / 1.35)
    if (group.current) {
      group.current.position.y = y + (1 - progress) * 1.25
      group.current.scale.y = Math.max(.01, progress)
      group.current.visible = elapsed.current > start
    }
  })

  return <group ref={group} position={[0, y, 0]} visible={false}>
    <mesh position={[0, -.02, 0]} castShadow receiveShadow><boxGeometry args={[2.82, .11, 1.8]}/><meshStandardMaterial color="#d9d4c8" roughness={.42}/></mesh>
    <mesh position={[0, .2, -.02]} castShadow><boxGeometry args={[2.66, .39, 1.68]}/><meshStandardMaterial color="#243443" roughness={.28} metalness={.28}/></mesh>
    {[-.88, -.3, .3, .88].map((x, i) => <group key={i}>
      <mesh position={[x, .2, .828]}><boxGeometry args={[.39, .27, .025]}/><meshStandardMaterial color="#78b6c3" emissive="#315d69" emissiveIntensity={.28} metalness={.4} roughness={.2}/></mesh>
      <mesh position={[x, .2, .85]}><boxGeometry args={[.025, .31, .035]}/><meshStandardMaterial color="#d0b477" metalness={.65} roughness={.25}/></mesh>
    </group>)}
    <mesh position={[0, .06, 1.02]} castShadow><boxGeometry args={[2.58, .055, .48]}/><meshStandardMaterial color="#c7a85f" metalness={.58} roughness={.26}/></mesh>
    <mesh position={[0, .19, 1.24]}><boxGeometry args={[2.52, .025, .018]}/><meshStandardMaterial color="#a8d9dc" transparent opacity={.66} metalness={.35} roughness={.18}/></mesh>
    <mesh position={[-1.26, .26, .865]}><boxGeometry args={[.025, .34, .05]}/><meshStandardMaterial color="#d7b86c" metalness={.7}/></mesh>
    <mesh position={[1.26, .26, .865]}><boxGeometry args={[.025, .34, .05]}/><meshStandardMaterial color="#d7b86c" metalness={.7}/></mesh>
  </group>
}

function Building({ elapsed }) {
  const base = useRef()
  const crown = useRef()
  const podium = useRef()
  const facade = useRef()
  const floors = useMemo(() => Array.from({ length: 6 }, (_, i) => i), [])
  useFrame((state) => {
    const t = elapsed.current
    const foundation = ease((t - .25) / 1.1)
    if (base.current) { base.current.scale.y = Math.max(.01, foundation); base.current.visible = t > .25 }
    const p = ease((t - .8) / 1.2)
    if (podium.current) { podium.current.scale.y = Math.max(.01, p); podium.current.visible = t > .8 }
    const roof = ease((t - 10.4) / 1.2)
    if (crown.current) { crown.current.scale.y = Math.max(.01, roof); crown.current.visible = t > 8.5 }
    if (facade.current) facade.current.material.emissiveIntensity = .12 + ease((t - 12.7) / 1.8) * .75
    state.camera.position.x = 4.35 + Math.sin(t * .19) * .24
    state.camera.position.y = 2.6 + Math.sin(t * .13) * .09
    state.camera.lookAt(0, .05, 0)
  })

  return <group rotation={[0, -.2, 0]}>
    <mesh ref={base} position={[0, -1.74, 0]} castShadow receiveShadow visible={false}><boxGeometry args={[3.55, .2, 2.45]}/><meshStandardMaterial color="#b99c61" metalness={.45} roughness={.34}/></mesh>
    <group ref={podium} position={[0, -1.49, 0]} visible={false}>
      <mesh position={[0, .02, 0]} castShadow receiveShadow><boxGeometry args={[3.15, .42, 2.02]}/><meshStandardMaterial color="#d3d0c5" roughness={.42}/></mesh>
      <mesh ref={facade} position={[0, .03, 1.02]}><boxGeometry args={[2.22, .34, .025]}/><meshStandardMaterial color="#71aebb" emissive="#63d4df" emissiveIntensity={.12} metalness={.38} roughness={.18}/></mesh>
      <mesh position={[0, .04, 1.045]}><boxGeometry args={[.48, .35, .035]}/><meshStandardMaterial color="#dbbd77" metalness={.55} roughness={.28}/></mesh>
      <mesh position={[0, .27, 0]}><boxGeometry args={[3.3, .09, 2.14]}/><meshStandardMaterial color="#d6b86e" metalness={.45} roughness={.31}/></mesh>
    </group>
    {floors.map(index => <Floor key={index} index={index} elapsed={elapsed}/>)}
    <group ref={crown} position={[0, 1.72, 0]} visible={false}>
      <mesh position={[0, .08, 0]} castShadow><boxGeometry args={[2.96, .12, 1.96]}/><meshStandardMaterial color="#d7b665" metalness={.55} roughness={.27}/></mesh>
      {[-1.1, -.72, -.34, .04, .42, .8, 1.18].map(x => <mesh key={x} position={[x, -.13, -.82]}><boxGeometry args={[.035, .32, .04]}/><meshStandardMaterial color="#d8bd7e" metalness={.66} roughness={.25}/></mesh>)}
    </group>
  </group>
}

function Site({ elapsed }) {
  const trees = useMemo(() => [[-2.05, -1.67, .5], [2.0, -1.67, -.45], [-1.82, -1.67, -1.1]], [])
  return <group>
    <mesh position={[0, -1.91, 0]} receiveShadow><boxGeometry args={[200, .12, 200]}/><meshStandardMaterial color="#0a1520" roughness={.92}/></mesh>
    {trees.map(([x,y,z], i) => <AmenityTree key={i} index={i} position={[x,y,z]} elapsed={elapsed}/>) }
    <LandscapingPool elapsed={elapsed}/>
  </group>
}

function AmenityTree({ index, position, elapsed }) {
  const tree = useRef()
  useFrame(() => {
    const growth = ease((elapsed.current - 11.2 - index * .28) / .9)
    if (tree.current) {
      tree.current.scale.set(1, Math.max(.01, growth), 1)
      tree.current.visible = elapsed.current > 11.2 + index * .28
    }
  })
  return <group ref={tree} position={position} visible={false}>
      <mesh position={[0,.27,0]}><cylinderGeometry args={[.035,.06,.55,8]}/><meshStandardMaterial color="#ad8854"/></mesh>
      <mesh position={[0,.68,0]} scale={.48}><icosahedronGeometry args={[1,1]}/><meshStandardMaterial color="#32746c" roughness={.84}/></mesh>
  </group>
}

function LandscapingPool({ elapsed }) {
  const pool = useRef()
  useFrame(() => {
    const growth = ease((elapsed.current - 12.2) / .8)
    if (pool.current) {
      pool.current.scale.set(Math.max(.01, growth), 1, Math.max(.01, growth))
      pool.current.visible = elapsed.current > 12.2
    }
  })
  return <mesh ref={pool} position={[1.35,-1.82,1.65]} visible={false}><boxGeometry args={[1.35,.045,.55]}/><meshStandardMaterial color="#36a8b0" metalness={.3} roughness={.2} emissive="#147585" emissiveIntensity={.35}/></mesh>
}

function Scene() {
  const elapsed = useRef(0)
  const { camera, size } = useThree()
  useEffect(() => {
    const compact = size.width < 620
    camera.position.set(compact ? 3.25 : 4.35, compact ? 2.9 : 2.6, compact ? 9.6 : 7.5)
    camera.fov = compact ? 54 : 35
    camera.updateProjectionMatrix()
  }, [camera, size.width])
  useFrame((_, delta) => { elapsed.current = Math.min(15, elapsed.current + delta) })
  return <>
    <color attach="background" args={['#07101b']}/>
    <fog attach="fog" args={['#07101b', 9, 18]}/>
    <ambientLight intensity={1.1} color="#b7d3e5"/>
    <directionalLight position={[-4, 7, 5]} intensity={3.2} color="#f3d49a" castShadow shadow-mapSize={[1024,1024]}/>
    <pointLight position={[3, 2, -3]} intensity={26} distance={11} color="#52c9e2"/>
    <Building elapsed={elapsed}/>
    <Site elapsed={elapsed}/>
    <ContactShadows position={[0,-1.82,0]} opacity={.48} scale={8} blur={2.5} far={3}/>
  </>
}

export default function IntroBuildScene() {
  return <div className="intro-build-canvas-wrap">
    <Canvas shadows dpr={[1, 1.65]} camera={{ position: [4.35, 2.6, 7.5], fov: 35, near: .1, far: 100 }} gl={{ antialias: true, alpha: false }}>
      <Scene/>
    </Canvas>
    <div className="intro-build-index">KS / 15 SECOND APARTMENT BUILD</div>
  </div>
}
