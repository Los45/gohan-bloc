import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Float, OrbitControls, Sparkles } from '@react-three/drei'
import {
  BowlModel,
  BurgerModel,
  ComboModel,
  CupModel,
  EspressoModel,
  ToastBoxModel,
} from './ProductModels'

function ActiveModel({ item }) {
  const groupRef = useRef()

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.28
    }
  })

  if (!item) return null

  return (
    <Float speed={1.6} rotationIntensity={0.14} floatIntensity={0.32}>
      <group ref={groupRef}>
        {item.modelType === 'cup' && <CupModel visual={item.visual} />}
        {item.modelType === 'espresso' && <EspressoModel />}
        {item.modelType === 'burger' && <BurgerModel visual={item.visual} />}
        {item.modelType === 'bowl' && <BowlModel visual={item.visual} />}
        {item.modelType === 'toast' && <ToastBoxModel visual={item.visual} />}
        {item.modelType === 'combo' && <ComboModel visual={item.visual} />}
      </group>
    </Float>
  )
}

/**
 * Minimalist Japanese Wabi-Sabi pedestal ring beneath the floating 3D object
 */
function Pedestal() {
  const ringRef = useRef()
  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.z = state.clock.elapsedTime * 0.1
    }
  })

  return (
    <group position={[0, -1.25, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <cylinderGeometry args={[1.65, 1.85, 0.14, 64]} />
        <meshStandardMaterial color="#0D1B33" roughness={0.62} metalness={0.22} />
      </mesh>
      <mesh ref={ringRef} position={[0, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.45, 1.49, 64]} />
        <meshStandardMaterial
          color="#C9A96E"
          emissive="#C9A96E"
          emissiveIntensity={0.3}
          roughness={0.35}
        />
      </mesh>
    </group>
  )
}

export default function ShowcaseCanvas({ item, interactive = true, className = '' }) {
  return (
    <div className={`relative w-full h-full ${className}`}>
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0.65, 4.4], fov: 36 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.52} color="#E9F0FA" />
        <directionalLight
          position={[4, 6, 5]}
          intensity={1.55}
          color="#FFF3DF"
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <pointLight position={[-4, 2, -2]} intensity={0.85} color="#4A80D4" />
        <pointLight position={[3, -1, -3]} intensity={0.45} color="#C9A96E" />

        <Suspense fallback={null}>
          <Environment preset="city" />
          <ActiveModel item={item} />
          <Pedestal />
          <Sparkles
            count={28}
            scale={[5, 4, 4]}
            size={1.6}
            speed={0.25}
            opacity={0.32}
            color="#C9A96E"
          />
          <ContactShadows
            position={[0, -1.17, 0]}
            opacity={0.52}
            scale={6}
            blur={2.4}
            far={4}
            color="#040812"
          />
        </Suspense>

        {interactive && (
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            minPolarAngle={Math.PI / 3.8}
            maxPolarAngle={Math.PI / 1.9}
          />
        )}
      </Canvas>
    </div>
  )
}
