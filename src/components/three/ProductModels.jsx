import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import {
  getBowlWrapTexture,
  getBunTexture,
  getCupLogoTexture,
  getDrinkGradientTexture,
  getToastBoxTexture,
} from './textures'

/**
 * Floating garnish cluster for iced drinks (caramel cubes, citrus slice, pistachio, lychee, etc.)
 */
function DrinkGarnish({ type }) {
  const ref = useRef()
  useFrame((state) => {
    if (!ref.current) return
    ref.current.position.y = 0.92 + Math.sin(state.clock.elapsedTime * 1.4) * 0.05
    ref.current.rotation.y = state.clock.elapsedTime * 0.28
  })

  if (!type || type === 'none') return null

  return (
    <group ref={ref} position={[0.42, 0.92, 0.35]}>
      {type === 'caramel' && (
        <>
          <mesh position={[-0.08, 0.14, 0.04]} rotation={[0.3, 0.5, 0.2]} castShadow>
            <boxGeometry args={[0.26, 0.24, 0.26]} />
            <meshStandardMaterial color="#C86D24" roughness={0.28} metalness={0.08} />
          </mesh>
          <mesh position={[0.18, 0.28, -0.06]} rotation={[-0.4, 0.2, 0.5]} castShadow>
            <boxGeometry args={[0.22, 0.22, 0.22]} />
            <meshStandardMaterial color="#DE8531" roughness={0.25} metalness={0.08} />
          </mesh>
        </>
      )}
      {type === 'pistachio' && (
        <>
          {[
            [-0.05, 0.16, 0.02, 0.4, 0.6],
            [0.18, 0.32, -0.08, -0.3, 1.1],
            [0.02, 0.44, 0.14, 0.8, 0.2],
          ].map(([x, y, z, rx, ry], i) => (
            <group key={i} position={[x, y, z]} rotation={[rx, ry, 0]}>
              <mesh castShadow>
                <sphereGeometry args={[0.11, 14, 14]} />
                <meshStandardMaterial color="#7C9A47" roughness={0.62} />
              </mesh>
              <mesh scale={[1.18, 0.95, 0.85]}>
                <sphereGeometry args={[0.11, 12, 12, 0, Math.PI]} />
                <meshStandardMaterial color="#D9C8A6" roughness={0.78} />
              </mesh>
            </group>
          ))}
        </>
      )}
      {(type === 'lemon' || type === 'orange') && (
        <group position={[0.02, 0.22, 0]} rotation={[0.45, -0.3, 0.25]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.38, 0.38, 0.06, 28]} />
            <meshStandardMaterial
              color={type === 'lemon' ? '#F3D23D' : '#F28B20'}
              roughness={0.35}
            />
          </mesh>
          <mesh position={[0, 0.005, 0]}>
            <cylinderGeometry args={[0.31, 0.31, 0.065, 24]} />
            <meshStandardMaterial
              color={type === 'lemon' ? '#F9E88A' : '#F7A93B'}
              roughness={0.42}
            />
          </mesh>
        </group>
      )}
      {type === 'pineapple' && (
        <group position={[0, 0.22, 0]} rotation={[0.25, 0.5, -0.3]}>
          <mesh castShadow>
            <coneGeometry args={[0.28, 0.44, 6]} />
            <meshStandardMaterial color="#EFC33D" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.28, 0]} rotation={[0.2, 0.4, 0]}>
            <coneGeometry args={[0.14, 0.36, 5]} />
            <meshStandardMaterial color="#4C8A38" roughness={0.6} />
          </mesh>
        </group>
      )}
      {type === 'apple' && (
        <group position={[0, 0.2, 0]} rotation={[0.1, 0.4, -0.2]}>
          <mesh castShadow>
            <sphereGeometry args={[0.26, 20, 20]} />
            <meshStandardMaterial color="#D6483A" roughness={0.28} />
          </mesh>
          <mesh position={[0, 0.26, 0]}>
            <cylinderGeometry args={[0.02, 0.02, 0.16, 8]} />
            <meshStandardMaterial color="#5E3A20" roughness={0.85} />
          </mesh>
        </group>
      )}
      {type === 'lychee' && (
        <>
          <mesh position={[-0.08, 0.18, 0.02]} castShadow>
            <sphereGeometry args={[0.2, 18, 18]} />
            <meshStandardMaterial color="#C83E4D" roughness={0.72} />
          </mesh>
          <mesh position={[0.18, 0.28, -0.05]} castShadow>
            <sphereGeometry args={[0.18, 18, 18]} />
            <meshStandardMaterial color="#F2EFE9" roughness={0.3} />
          </mesh>
        </>
      )}
    </group>
  )
}

/**
 * Interactive 3D Gohan Bloc Iced Cup (Coffee Base, Milk Base, Choco Base, Tea Base)
 */
export function CupModel({ visual }) {
  const {
    topColor = '#EADBC8',
    midColor = '#A97852',
    bottomColor = '#3B2314',
    hasDomeLid = true,
    hasIce = true,
    garnish = 'none',
  } = visual || {}

  const logoTex = useMemo(() => getCupLogoTexture(), [])
  const drinkTex = useMemo(
    () => getDrinkGradientTexture(topColor, midColor, bottomColor),
    [topColor, midColor, bottomColor]
  )

  return (
    <group position={[0, -0.1, 0]}>
      {/* Inner drink liquid */}
      <mesh position={[0, -0.08, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.68, 0.45, 1.78, 42]} />
        <meshStandardMaterial map={drinkTex} roughness={0.28} metalness={0.04} />
      </mesh>

      {/* Top cream/liquid surface */}
      <mesh position={[0, 0.815, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.68, 42]} />
        <meshStandardMaterial color={topColor} roughness={0.35} />
      </mesh>

      {/* Floating translucent ice cubes */}
      {hasIce && (
        <group position={[0, 0.72, 0]}>
          {[
            [-0.22, 0.04, 0.14, 0.24, 0.2, 0.3],
            [0.2, 0.06, -0.12, 0.26, -0.4, 0.18],
            [0.02, 0.02, 0.28, 0.22, 0.8, 0.4],
            [-0.16, 0.03, -0.25, 0.2, 0.1, -0.25],
          ].map(([x, y, z, s, ry, rx], idx) => (
            <mesh key={idx} position={[x, y, z]} rotation={[rx, ry, 0.12]}>
              <boxGeometry args={[s, s * 0.85, s]} />
              <meshPhysicalMaterial
                color="#EBF4FC"
                roughness={0.08}
                transmission={0.78}
                thickness={0.35}
                transparent
                opacity={0.78}
              />
            </mesh>
          ))}
        </group>
      )}

      {/* Clear outer tapered plastic cup */}
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[0.74, 0.49, 1.98, 42, 1, true]} />
        <meshPhysicalMaterial
          color="#FFFFFF"
          transparent
          opacity={0.22}
          roughness={0.06}
          metalness={0.05}
          clearcoat={1}
          clearcoatRoughness={0.05}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Wraparound GOHAN BLOC blue printed logo */}
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[0.746, 0.496, 1.55, 42, 1, true]} />
        <meshStandardMaterial
          map={logoTex}
          transparent
          depthWrite={false}
          roughness={0.3}
        />
      </mesh>

      {/* Rim collar */}
      <mesh position={[0, 0.94, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.745, 0.045, 16, 48]} />
        <meshPhysicalMaterial
          color="#F5F7FA"
          roughness={0.14}
          transparent
          opacity={0.78}
        />
      </mesh>

      {/* Lid: Domed vs Flat */}
      {hasDomeLid ? (
        <group position={[0, 0.94, 0]}>
          <mesh>
            <sphereGeometry args={[0.735, 36, 20, 0, Math.PI * 2, 0, Math.PI / 2.25]} />
            <meshPhysicalMaterial
              color="#FFFFFF"
              transparent
              opacity={0.34}
              roughness={0.08}
              clearcoat={1}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
          {/* Sip hole ring */}
          <mesh position={[0, 0.72, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.14, 0.018, 12, 24]} />
            <meshStandardMaterial color="#E6EBF2" roughness={0.2} transparent opacity={0.7} />
          </mesh>
        </group>
      ) : (
        <mesh position={[0, 0.96, 0]}>
          <cylinderGeometry args={[0.74, 0.74, 0.03, 42]} />
          <meshPhysicalMaterial
            color="#FFFFFF"
            transparent
            opacity={0.32}
            roughness={0.08}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* Subtle navy straw */}
      <mesh position={[0.16, 1.15, -0.05]} rotation={[0.08, 0, -0.14]} castShadow>
        <cylinderGeometry args={[0.042, 0.042, 1.55, 16]} />
        <meshStandardMaterial color="#10213E" roughness={0.35} />
      </mesh>

      {/* Dynamic garnish */}
      <DrinkGarnish type={garnish} />
    </group>
  )
}

/**
 * Classic Espresso shot glass
 */
export function EspressoModel() {
  return (
    <group position={[0, -0.25, 0]}>
      {/* Dark espresso liquid */}
      <mesh position={[0, -0.05, 0]} castShadow>
        <cylinderGeometry args={[0.46, 0.34, 0.92, 36]} />
        <meshStandardMaterial color="#1E1008" roughness={0.18} />
      </mesh>
      {/* Golden crema layer */}
      <mesh position={[0, 0.44, 0]} castShadow>
        <cylinderGeometry args={[0.47, 0.46, 0.14, 36]} />
        <meshStandardMaterial color="#B97B3E" roughness={0.55} />
      </mesh>
      {/* Heavy shot glass */}
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.51, 0.38, 1.15, 36, 1, true]} />
        <meshPhysicalMaterial
          color="#FFFFFF"
          transparent
          opacity={0.28}
          roughness={0.05}
          clearcoat={1}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      {/* Thick glass base */}
      <mesh position={[0, -0.58, 0]} castShadow>
        <cylinderGeometry args={[0.38, 0.36, 0.16, 36]} />
        <meshPhysicalMaterial color="#DCE6F0" transparent opacity={0.55} roughness={0.08} />
      </mesh>
      {/* Floating saucer plate */}
      <mesh position={[0, -0.7, 0]} receiveShadow>
        <cylinderGeometry args={[0.88, 0.72, 0.08, 42]} />
        <meshStandardMaterial color="#162D54" roughness={0.45} metalness={0.15} />
      </mesh>
    </group>
  )
}

/**
 * Interactive 3D Gohan Bloc Burger (Beef Smash & Crispy Chicken Burgers)
 */
export function BurgerModel({ visual, scale = 1 }) {
  const {
    doublePatty = false,
    isChicken = false,
    hasLettuce = false,
    sauceColor = '#C86D2D',
    cheeseColor = '#F3B42A',
  } = visual || {}

  const bunTex = useMemo(() => getBunTexture(), [])

  const pattyY1 = doublePatty ? -0.18 : -0.05
  const topBunY = doublePatty ? 0.52 : 0.32

  return (
    <group position={[0, -0.08, 0]} scale={scale}>
      {/* Bottom brioche bun */}
      <mesh position={[0, -0.44, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.92, 0.86, 0.28, 36]} />
        <meshStandardMaterial map={bunTex} roughness={0.68} />
      </mesh>

      {/* Optional ruffled romaine lettuce */}
      {hasLettuce && (
        <group position={[0, -0.26, 0]}>
          {[0, 0.78, 1.56, 2.35, 3.14, 3.92, 4.71, 5.49].map((angle, i) => (
            <mesh
              key={i}
              position={[Math.cos(angle) * 0.58, (i % 2) * 0.03, Math.sin(angle) * 0.58]}
              rotation={[0.25, -angle, 0.18]}
              castShadow
            >
              <boxGeometry args={[0.62, 0.06, 0.58]} />
              <meshStandardMaterial color={i % 2 === 0 ? '#4D8E31' : '#63A83E'} roughness={0.62} />
            </mesh>
          ))}
        </group>
      )}

      {/* Primary patty (beef smash or crispy chicken) */}
      <mesh position={[0, pattyY1, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.96, 0.94, isChicken ? 0.28 : 0.2, 28]} />
        <meshStandardMaterial
          color={isChicken ? '#C97B2E' : '#4A2616'}
          roughness={isChicken ? 0.85 : 0.72}
        />
      </mesh>

      {/* First melted cheese slice */}
      <mesh position={[0, pattyY1 + (isChicken ? 0.15 : 0.11), 0]} rotation={[0, 0.35, 0]} castShadow>
        <boxGeometry args={[1.45, 0.055, 1.45]} />
        <meshStandardMaterial color={cheeseColor} roughness={0.32} />
      </mesh>

      {/* Double patty stack for Smashzilla */}
      {doublePatty && (
        <>
          <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.94, 0.92, 0.2, 28]} />
            <meshStandardMaterial color="#3E1E11" roughness={0.72} />
          </mesh>
          <mesh position={[0, 0.24, 0]} rotation={[0, 0.9, 0]} castShadow>
            <boxGeometry args={[1.42, 0.055, 1.42]} />
            <meshStandardMaterial color={cheeseColor} roughness={0.3} />
          </mesh>
        </>
      )}

      {/* Signature sauce glaze */}
      <mesh position={[0, topBunY - 0.14, 0]}>
        <cylinderGeometry args={[0.88, 0.9, 0.07, 28]} />
        <meshStandardMaterial color={sauceColor} roughness={0.22} metalness={0.05} />
      </mesh>

      {/* Fluffy toasted top brioche bun */}
      <mesh position={[0, topBunY, 0]} castShadow receiveShadow>
        <sphereGeometry args={[0.94, 36, 22, 0, Math.PI * 2, 0, Math.PI / 1.9]} />
        <meshStandardMaterial map={bunTex} roughness={0.58} />
      </mesh>

      {/* Sesame seeds accent */}
      {[
        [0.2, 0.54, 0.24],
        [-0.28, 0.52, 0.18],
        [0.05, 0.62, -0.14],
        [0.36, 0.44, -0.2],
        [-0.14, 0.48, -0.35],
        [-0.4, 0.4, -0.05],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, topBunY + y * 0.65, z]} rotation={[0.4, i, 0.2]}>
          <sphereGeometry args={[0.032, 8, 8]} />
          <meshStandardMaterial color="#F3E6C4" roughness={0.7} />
        </mesh>
      ))}
    </group>
  )
}

/**
 * Interactive 3D Gohan Bloc Rice Bowl (Beef Rice Bowl & Chicken Rice Bowl)
 */
export function BowlModel({ visual }) {
  const { meatColor = '#5B341E', sauceColor = '#361C10', hasMayoDrizzle = true } = visual || {}
  const wrapTex = useMemo(() => getBowlWrapTexture(), [])

  return (
    <group position={[0, -0.18, 0]}>
      {/* White paper bowl with GOHAN BLOC blue branding */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[1.08, 0.72, 1.05, 42, 1, false]} />
        <meshStandardMaterial map={wrapTex} roughness={0.55} />
      </mesh>

      {/* Bowl rolled rim */}
      <mesh position={[0, 0.53, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.08, 0.045, 14, 48]} />
        <meshStandardMaterial color="#F7F4EE" roughness={0.45} />
      </mesh>

      {/* Bed of warm Japanese rice */}
      <mesh position={[0, 0.48, 0]} receiveShadow>
        <cylinderGeometry args={[1.03, 0.96, 0.14, 36]} />
        <meshStandardMaterial color="#F5F2EB" roughness={0.78} />
      </mesh>

      {/* Shredded lettuce half */}
      <group position={[0.36, 0.57, 0]}>
        {[
          [0, 0.02, 0.15, 0.4, 0.2],
          [0.12, 0.04, -0.18, -0.3, 0.6],
          [-0.08, 0.05, 0.0, 0.1, -0.4],
          [0.2, 0.02, 0.35, 0.5, 0.1],
        ].map(([x, y, z, rx, rz], i) => (
          <mesh key={i} position={[x, y, z]} rotation={[rx, i * 0.7, rz]} castShadow>
            <boxGeometry args={[0.38, 0.07, 0.36]} />
            <meshStandardMaterial color="#79B443" roughness={0.62} />
          </mesh>
        ))}
        {/* Mayo drizzle stripes */}
        {hasMayoDrizzle &&
          [-0.18, -0.02, 0.14].map((z, i) => (
            <mesh key={i} position={[0.06, 0.11, z]} rotation={[0, 0.3, Math.PI / 2]}>
              <cylinderGeometry args={[0.025, 0.025, 0.54, 10]} />
              <meshStandardMaterial color="#FAF6EA" roughness={0.35} />
            </mesh>
          ))}
      </group>

      {/* Protein topping half (beef shortplate or crispy chicken) */}
      <group position={[-0.36, 0.58, 0]}>
        {[
          [-0.08, 0.03, 0.16, 0.3, 0.4],
          [0.08, 0.08, -0.12, -0.2, 0.9],
          [-0.18, 0.05, -0.24, 0.5, -0.2],
          [0.04, 0.11, 0.05, 0.1, 0.2],
          [-0.05, 0.04, 0.36, -0.3, 0.7],
        ].map(([x, y, z, rx, ry], i) => (
          <mesh key={i} position={[x, y, z]} rotation={[rx, ry, 0.12]} castShadow>
            <dodecahedronGeometry args={[0.24, 0]} />
            <meshStandardMaterial color={meatColor} roughness={0.58} />
          </mesh>
        ))}
        {/* Sauce glaze cap */}
        <mesh position={[-0.04, 0.12, 0.02]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.42, 24]} />
          <meshStandardMaterial color={sauceColor} roughness={0.22} metalness={0.08} transparent opacity={0.86} />
        </mesh>
      </group>
    </group>
  )
}

/**
 * Interactive 3D Toast / Snack Box
 */
export function ToastBoxModel({ visual }) {
  const { spreadColor = '#7EA24A', crumbColor = '#2A2523', mode = 'flat' } = visual || {}
  const boxTex = useMemo(() => getToastBoxTexture(), [])

  return (
    <group position={[0, -0.15, 0]}>
      {/* Takeaway boat tray */}
      <mesh position={[0, -0.28, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.9, 0.14, 1.35]} />
        <meshStandardMaterial color="#F6F2EA" roughness={0.62} />
      </mesh>
      {/* Front branded wall */}
      <mesh position={[0, -0.02, 0.68]} rotation={[-0.14, 0, 0]} castShadow>
        <boxGeometry args={[1.94, 0.56, 0.06]} />
        <meshStandardMaterial map={boxTex} roughness={0.55} />
      </mesh>
      {/* Back wall */}
      <mesh position={[0, -0.02, -0.68]} rotation={[0.14, 0, 0]} castShadow>
        <boxGeometry args={[1.94, 0.56, 0.06]} />
        <meshStandardMaterial color="#F2ECE1" roughness={0.6} />
      </mesh>
      {/* Side walls */}
      <mesh position={[-0.96, -0.02, 0]} rotation={[0, 0, 0.14]} castShadow>
        <boxGeometry args={[0.06, 0.56, 1.36]} />
        <meshStandardMaterial color="#F0E9DC" roughness={0.6} />
      </mesh>
      <mesh position={[0.96, -0.02, 0]} rotation={[0, 0, -0.14]} castShadow>
        <boxGeometry args={[0.06, 0.56, 1.36]} />
        <meshStandardMaterial color="#F0E9DC" roughness={0.6} />
      </mesh>

      {mode === 'flat' && (
        <group position={[0, 0.08, 0]}>
          {/* Thick toasted bread */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[1.48, 0.36, 1.04]} />
            <meshStandardMaterial color="#D9A159" roughness={0.78} />
          </mesh>
          {/* Spread glaze */}
          <mesh position={[0, 0.2, 0]} castShadow>
            <boxGeometry args={[1.32, 0.07, 0.88]} />
            <meshStandardMaterial color={spreadColor} roughness={0.34} />
          </mesh>
          {/* Crumbles */}
          {[
            [-0.4, 0.26, 0.18],
            [0.32, 0.26, -0.15],
            [0.05, 0.26, 0.24],
            [-0.22, 0.26, -0.22],
            [0.45, 0.26, 0.1],
          ].map(([x, y, z], i) => (
            <mesh key={i} position={[x, y, z]} rotation={[0.4, i, 0.2]} castShadow>
              <dodecahedronGeometry args={[0.08, 0]} />
              <meshStandardMaterial color={crumbColor} roughness={0.72} />
            </mesh>
          ))}
        </group>
      )}

      {mode === 'stack' && (
        <group position={[0, 0.36, 0]}>
          {/* Left toast slice */}
          <mesh position={[-0.36, 0, 0]} rotation={[0, 0, 0.08]} castShadow>
            <boxGeometry args={[0.32, 1.15, 0.96]} />
            <meshStandardMaterial color="#D9A159" roughness={0.74} />
          </mesh>
          {/* Right toast slice */}
          <mesh position={[0.36, 0, 0]} rotation={[0, 0, -0.08]} castShadow>
            <boxGeometry args={[0.32, 1.15, 0.96]} />
            <meshStandardMaterial color="#D9A159" roughness={0.74} />
          </mesh>
          {/* Filling: ground beef, cheese & lettuce */}
          <mesh position={[0, -0.05, 0]} castShadow>
            <boxGeometry args={[0.46, 0.98, 0.88]} />
            <meshStandardMaterial color="#58301B" roughness={0.68} />
          </mesh>
          <mesh position={[0.18, 0.22, 0.1]} castShadow>
            <boxGeometry args={[0.14, 0.85, 0.82]} />
            <meshStandardMaterial color={crumbColor} roughness={0.32} />
          </mesh>
          <mesh position={[-0.18, 0.15, 0.06]} castShadow>
            <boxGeometry args={[0.1, 0.92, 0.88]} />
            <meshStandardMaterial color="#5BA138" roughness={0.6} />
          </mesh>
          {/* Top sauce stripe */}
          <mesh position={[0, 0.56, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.12, 0.12, 0.82, 12]} />
            <meshStandardMaterial color={spreadColor} roughness={0.28} />
          </mesh>
        </group>
      )}

      {mode === 'fries' && (
        <group position={[0, 0.18, 0]}>
          {/* Golden french fries bundle */}
          {[
            [-0.45, 0.12, 0.05, 0.2, 0.3],
            [-0.22, 0.18, -0.1, -0.18, 0.12],
            [0.0, 0.22, 0.14, 0.1, -0.2],
            [0.24, 0.16, -0.16, -0.25, -0.1],
            [0.45, 0.12, 0.08, 0.22, 0.32],
            [-0.1, 0.24, 0.28, 0.32, 0.05],
            [0.18, 0.2, 0.24, -0.12, 0.28],
            [-0.32, 0.16, -0.26, -0.3, -0.18],
          ].map(([x, y, z, rx, rz], i) => (
            <mesh key={i} position={[x, y, z]} rotation={[rx, i * 0.4, rz]} castShadow>
              <boxGeometry args={[0.15, 0.96, 0.15]} />
              <meshStandardMaterial color={spreadColor} roughness={0.58} />
            </mesh>
          ))}
          {/* Dipping sauce ramekin */}
          <mesh position={[0.58, 0.18, -0.26]} castShadow>
            <cylinderGeometry args={[0.24, 0.19, 0.24, 24]} />
            <meshStandardMaterial color={crumbColor} roughness={0.28} />
          </mesh>
        </group>
      )}
    </group>
  )
}

/**
 * Interactive 3D Gohan Combo Set
 */
export function ComboModel({ visual }) {
  const { drinkType = 'coffee', burgers = 1 } = visual || {}

  return (
    <group position={[0, -0.18, 0]}>
      {/* Wooden minimalist serving board */}
      <mesh position={[0, -0.66, 0]} receiveShadow castShadow>
        <boxGeometry args={[3.1, 0.12, 2.0]} />
        <meshStandardMaterial color="#162D54" roughness={0.48} metalness={0.12} />
      </mesh>
      <mesh position={[0, -0.59, 0]} receiveShadow>
        <boxGeometry args={[2.95, 0.03, 1.85]} />
        <meshStandardMaterial color="#C9A96E" roughness={0.45} metalness={0.35} />
      </mesh>

      {/* Main burger */}
      <group position={[-0.65, -0.12, 0.15]}>
        <BurgerModel
          scale={0.68}
          visual={{
            doublePatty: false,
            isChicken: false,
            hasLettuce: false,
            sauceColor: '#C86D2D',
            cheeseColor: '#F3B42A',
          }}
        />
      </group>

      {/* Optional second burger */}
      {burgers > 1 && (
        <group position={[-0.1, -0.12, -0.45]}>
          <BurgerModel
            scale={0.62}
            visual={{
              doublePatty: false,
              isChicken: false,
              hasLettuce: true,
              sauceColor: '#4A2511',
              cheeseColor: '#E9A925',
            }}
          />
        </group>
      )}

      {/* Fries side */}
      <group position={[0.1, -0.35, 0.36]} scale={0.52}>
        <ToastBoxModel
          visual={{
            spreadColor: '#ECC159',
            crumbColor: '#C93320',
            mode: 'fries',
          }}
        />
      </group>

      {/* Drink: Gohan Aren iced coffee or soft drink can */}
      {drinkType === 'coffee' ? (
        <group position={[0.92, 0.12, -0.18]} scale={0.64}>
          <CupModel
            visual={{
              topColor: '#EADBC8',
              midColor: '#A97852',
              bottomColor: '#3B2314',
              hasDomeLid: true,
              hasIce: true,
              garnish: 'none',
            }}
          />
        </group>
      ) : (
        <group position={[0.92, -0.05, -0.18]}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.32, 0.32, 1.05, 32]} />
            <meshStandardMaterial color="#B82924" roughness={0.28} metalness={0.55} />
          </mesh>
          <mesh position={[0, 0.54, 0]}>
            <cylinderGeometry args={[0.29, 0.31, 0.06, 32]} />
            <meshStandardMaterial color="#D6DCE5" roughness={0.2} metalness={0.85} />
          </mesh>
        </group>
      )}
    </group>
  )
}
