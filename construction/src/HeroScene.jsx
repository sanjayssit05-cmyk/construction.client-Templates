import { useEffect, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Float } from '@react-three/drei'

function ArchitecturalModel() {
  const model = useRef(null)
  const { camera, size } = useThree()
  useEffect(() => {
    const compact = size.width < 620
    camera.position.set(4.8, compact ? 3.35 : 3.1, compact ? 7.2 : 6.5)
    camera.fov = compact ? 48 : 35
    camera.updateProjectionMatrix()
  }, [camera, size.width])
  useFrame(({ pointer }, delta) => {
    if (!model.current) return
    model.current.scale.setScalar(size.width < 620 ? .62 : .8)
    model.current.rotation.y += (pointer.x * .32 - model.current.rotation.y) * delta * 2
    model.current.rotation.x += (-pointer.y * .12 - model.current.rotation.x) * delta * 2
  })
  return <group ref={model} position={[0, -.35, 0]} scale={.8}>
    <mesh position={[0, -1.2, 0]} castShadow receiveShadow><boxGeometry args={[4.5, .18, 3.35]}/><meshStandardMaterial color="#a9a99f" roughness={.32}/></mesh>
    <mesh position={[-.32, -.35, -.08]} castShadow receiveShadow><boxGeometry args={[2.75, 1.55, 2.1]}/><meshStandardMaterial color="#e8e2d6" roughness={.46}/></mesh>
    <mesh position={[-.32, .48, -.08]} castShadow><boxGeometry args={[2.9, .13, 2.24]}/><meshStandardMaterial color="#f0ece3" roughness={.3}/></mesh>
    <mesh position={[.72, .39, -.04]} castShadow receiveShadow><boxGeometry args={[2.25, .13, 2.22]}/><meshStandardMaterial color="#d2aa63" metalness={.62} roughness={.28}/></mesh>
    <mesh position={[.62, .9, -.04]} castShadow receiveShadow><boxGeometry args={[1.92, .92, 1.84]}/><meshPhysicalMaterial color="#17394d" metalness={.54} roughness={.17} clearcoat={1}/></mesh>
    <mesh position={[.62, 1.4, -.04]} castShadow><boxGeometry args={[2.5, .13, 2.34]}/><meshStandardMaterial color="#d2aa63" metalness={.68} roughness={.25}/></mesh>
    <mesh position={[-.72, -.34, 1.0]}><boxGeometry args={[.72, 1.12, .035]}/><meshPhysicalMaterial color="#112e3e" metalness={.42} roughness={.12} clearcoat={1}/></mesh>
    <mesh position={[.1, -.36, 1.0]}><boxGeometry args={[.72, 1.12, .035]}/><meshPhysicalMaterial color="#112e3e" metalness={.42} roughness={.12} clearcoat={1}/></mesh>
    <mesh position={[.96, -.36, 1.0]}><boxGeometry args={[.52, 1.12, .035]}/><meshPhysicalMaterial color="#112e3e" metalness={.42} roughness={.12} clearcoat={1}/></mesh>
    <mesh position={[-.73, .88, .89]}><boxGeometry args={[.76, .66, .04]}/><meshPhysicalMaterial color="#081b2a" metalness={.55} roughness={.13} clearcoat={1}/></mesh>
    <mesh position={[.05, .88, .89]}><boxGeometry args={[.76, .66, .04]}/><meshPhysicalMaterial color="#081b2a" metalness={.55} roughness={.13} clearcoat={1}/></mesh>
    <mesh position={[.62, .91, .89]}><boxGeometry args={[.34, .65, .04]}/><meshPhysicalMaterial color="#081b2a" metalness={.55} roughness={.13} clearcoat={1}/></mesh>
    <mesh position={[1.02, .52, .99]}><boxGeometry args={[1.62, .035, .045]}/><meshStandardMaterial color="#d7b66f" metalness={.8} roughness={.2}/></mesh>
    {[-.74,-.2,.34,.88,1.42].map(x=><mesh key={x} position={[x,.34,.99]}><boxGeometry args={[.025,.36,.025]}/><meshStandardMaterial color="#d7b66f" metalness={.76}/></mesh>)}
    <mesh position={[-1.25, -.28, -1.2]} rotation={[0, .2, 0]}><boxGeometry args={[.1, 1.6, .1]}/><meshStandardMaterial color="#cba45f" metalness={.8}/></mesh>
    <mesh position={[1.85,-1.06,.1]}><boxGeometry args={[.76,.08,2.25]}/><meshPhysicalMaterial color="#1b9fbc" metalness={.38} roughness={.12} clearcoat={1}/></mesh>
    <mesh position={[1.85,-1.015,.1]}><boxGeometry args={[.78,.018,2.28]}/><meshStandardMaterial color="#52d7e7" emissive="#0d5967" emissiveIntensity={.4}/></mesh>
    <mesh position={[-1.72,-.78,.05]}><cylinderGeometry args={[.035,.05,.66,8]}/><meshStandardMaterial color="#9a7951"/></mesh>
    <mesh position={[-1.72,-.42,.05]}><sphereGeometry args={[.25,14,14]}/><meshStandardMaterial color="#385c50" roughness={.9}/></mesh>
    <mesh position={[1.93,-.8,-1.3]}><cylinderGeometry args={[.03,.05,.6,8]}/><meshStandardMaterial color="#9a7951"/></mesh>
    <mesh position={[1.93,-.46,-1.3]}><sphereGeometry args={[.21,14,14]}/><meshStandardMaterial color="#456452" roughness={.9}/></mesh>
  </group>
}

export default function HeroScene() {
  return <Canvas className="hero-model" camera={{ position: [4.8, 3.1, 6.5], fov: 35 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
    <ambientLight intensity={1.35}/>
    <directionalLight position={[4, 7, 5]} intensity={3.2} color="#ffe2ae" castShadow/>
    <pointLight position={[-4, 1, 2]} intensity={18} color="#20c9e8" distance={9}/>
    <pointLight position={[3, 2, -4]} intensity={11} color="#e8ad58" distance={8}/>
    <Float speed={1.1} rotationIntensity={.035} floatIntensity={.13}><ArchitecturalModel/></Float>
    <ContactShadows position={[0, -1.55, 0]} opacity={.42} scale={6} blur={2.5} far={5}/>
  </Canvas>
}
