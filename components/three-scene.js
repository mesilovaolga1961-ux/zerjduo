import { useRef, useMemo, Suspense } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, Stars, Trail, MeshDistortMaterial, MeshWobbleMaterial } from '@react-three/drei'
import * as THREE from 'three'

// Particle Field
function ParticleField({ count = 500 }) {
  const mesh = useRef()
  
  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    
    const colorOptions = [
      new THREE.Color('#DC2626'), // red
      new THREE.Color('#F59E0B'), // gold
      new THREE.Color('#3B82F6'), // blue
      new THREE.Color('#8B5CF6'), // purple
    ]
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20
      
      const color = colorOptions[Math.floor(Math.random() * colorOptions.length)]
      colors[i * 3] = color.r
      colors[i * 3 + 1] = color.g
      colors[i * 3 + 2] = color.b
      
      sizes[i] = Math.random() * 0.05 + 0.01
    }
    
    return { positions, colors, sizes }
  }, [count])
  
  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.05
      mesh.current.rotation.x = state.clock.elapsedTime * 0.03
    }
  })
  
  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particles.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={particles.colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

// Floating Torus (donut shape)
function FloatingTorus({ position, color, speed = 1, distort = 0.4 }) {
  return (
    <Float speed={speed} rotationIntensity={1} floatIntensity={1}>
      <mesh position={position}>
        <torusGeometry args={[1, 0.3, 16, 100]} />
        <MeshDistortMaterial
          color={color}
          distort={distort}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
    </Float>
  )
}

// Floating Icosahedron (geometric shape)
function FloatingIcosahedron({ position, color, speed = 1 }) {
  return (
    <Float speed={speed} rotationIntensity={1.5} floatIntensity={1}>
      <mesh position={position}>
        <icosahedronGeometry args={[1, 0]} />
        <MeshWobbleMaterial
          color={color}
          factor={0.3}
          speed={2}
          roughness={0.3}
          metalness={0.7}
        />
      </mesh>
    </Float>
  )
}

// Floating Box
function FloatingBox({ position, color, speed = 1, rotation = [0, 0, 0] }) {
  return (
    <Float speed={speed} rotationIntensity={1} floatIntensity={0.5}>
      <mesh position={position} rotation={rotation}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color={color}
          roughness={0.2}
          metalness={0.8}
          transparent
          opacity={0.9}
        />
      </mesh>
    </Float>
  )
}

// Floating Sphere with distortion
function FloatingSphere({ position, color, speed = 1, scale = 1 }) {
  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={1}>
      <mesh position={position} scale={scale}>
        <sphereGeometry args={[1, 32, 32]} />
        <MeshDistortMaterial
          color={color}
          distort={0.5}
          speed={3}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>
    </Float>
  )
}

// German Flag 3D
function GermanFlag({ position, scale = 1 }) {
  const group = useRef()
  
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1
    }
  })
  
  const flagColors = ['#000000', '#DD0000', '#FFCC00']
  
  return (
    <group ref={group} position={position} scale={scale}>
      {flagColors.map((color, i) => (
        <mesh key={i} position={[0, (1 - i) * 0.67 - 0.33, 0]}>
          <boxGeometry args={[2, 0.66, 0.05]} />
          <meshStandardMaterial color={color} roughness={0.5} metalness={0.3} />
        </mesh>
      ))}
    </group>
  )
}

// Animated Ring
function AnimatedRing({ position, color, radius = 2, tube = 0.05 }) {
  const mesh = useRef()
  
  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.x = state.clock.elapsedTime * 0.5
      mesh.current.rotation.y = state.clock.elapsedTime * 0.3
    }
  })
  
  return (
    <mesh ref={mesh} position={position}>
      <torusGeometry args={[radius, tube, 16, 100]} />
      <meshStandardMaterial color={color} roughness={0.2} metalness={0.9} />
    </mesh>
  )
}

// Light rig
function LightRig() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#DC2626" />
      <pointLight position={[10, -10, 5]} intensity={0.5} color="#F59E0B" />
    </>
  )
}

// Camera Controller
function CameraRig() {
  const { camera, mouse } = useThree()
  
  useFrame(() => {
    camera.position.x += (mouse.x * 2 - camera.position.x) * 0.05
    camera.position.y += (mouse.y * 1 - camera.position.y) * 0.05
    camera.lookAt(0, 0, 0)
  })
  
  return null
}

// Main Hero 3D Scene
export function Hero3DScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        style={{ background: 'transparent' }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <CameraRig />
          <LightRig />
          
          {/* Particles */}
          <ParticleField count={800} />
          
          {/* Stars background */}
          <Stars radius={50} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
          
          {/* Floating objects */}
          <FloatingTorus position={[-4, 2, -2]} color="#DC2626" speed={0.8} />
          <FloatingTorus position={[4, -1, -3]} color="#F59E0B" speed={1.2} distort={0.3} />
          
          <FloatingIcosahedron position={[3, 2, -1]} color="#3B82F6" speed={1} />
          <FloatingIcosahedron position={[-3, -2, -2]} color="#8B5CF6" speed={0.7} />
          
          <FloatingSphere position={[0, 0, -4]} color="#DC2626" speed={0.5} scale={1.5} />
          <FloatingSphere position={[-2, 1, -1]} color="#F59E0B" speed={1} scale={0.5} />
          
          <FloatingBox position={[2, -2, 0]} color="#3B82F6" speed={0.8} rotation={[0.5, 0.5, 0]} />
          <FloatingBox position={[-4, 0, -2]} color="#8B5CF6" speed={1.2} rotation={[0.3, 0.7, 0.2]} />
          
          {/* Animated rings */}
          <AnimatedRing position={[0, 0, -5]} color="#DC2626" radius={4} tube={0.02} />
          <AnimatedRing position={[0, 0, -6]} color="#F59E0B" radius={5} tube={0.015} />
          
          {/* German Flag */}
          <GermanFlag position={[4, 0, -4]} scale={0.8} />
        </Suspense>
      </Canvas>
    </div>
  )
}

// Mini 3D Scene for cards
export function Mini3DScene({ type = 'sphere', color = '#DC2626' }) {
  const shapes = {
    sphere: <sphereGeometry args={[1, 32, 32]} />,
    torus: <torusGeometry args={[1, 0.4, 16, 100]} />,
    box: <boxGeometry args={[1.5, 1.5, 1.5]} />,
    icosahedron: <icosahedronGeometry args={[1, 0]} />,
    octahedron: <octahedronGeometry args={[1, 0]} />,
    cone: <coneGeometry args={[1, 2, 32]} />,
  }
  
  const materials = {
    sphere: <MeshDistortMaterial color={color} distort={0.4} speed={2} roughness={0.2} metalness={0.8} />,
    torus: <meshStandardMaterial color={color} roughness={0.2} metalness={0.9} />,
    box: <meshStandardMaterial color={color} roughness={0.3} metalness={0.7} />,
    icosahedron: <MeshWobbleMaterial color={color} factor={0.3} speed={2} roughness={0.3} metalness={0.7} />,
    octahedron: <meshStandardMaterial color={color} roughness={0.2} metalness={0.8} />,
    cone: <meshStandardMaterial color={color} roughness={0.3} metalness={0.6} />,
  }
  
  return (
    <div className="w-full h-full min-h-[120px]">
      <Canvas camera={{ position: [0, 0, 4], fov: 45 }} style={{ background: 'transparent' }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 5, 5]} intensity={1} />
          <pointLight position={[-5, -5, 5]} intensity={0.5} color={color} />
          
          <Float speed={2} rotationIntensity={1} floatIntensity={1}>
            {shapes[type]}
            {materials[type]}
          </Float>
        </Suspense>
      </Canvas>
    </div>
  )
}

// Particle Explosion Effect
export function ParticleExplosion({ color = '#DC2626', count = 100 }) {
  const mesh = useRef()
  
  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const velocities = []
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = 0
      positions[i * 3 + 1] = 0
      positions[i * 3 + 2] = 0
      
      velocities.push({
        x: (Math.random() - 0.5) * 0.2,
        y: (Math.random() - 0.5) * 0.2,
        z: (Math.random() - 0.5) * 0.2,
      })
    }
    
    return { positions, velocities }
  }, [count])
  
  useFrame(() => {
    if (mesh.current) {
      const positions = mesh.current.geometry.attributes.position.array
      for (let i = 0; i < count; i++) {
        positions[i * 3] += particles.velocities[i].x
        positions[i * 3 + 1] += particles.velocities[i].y
        positions[i * 3 + 2] += particles.velocities[i].z
        
        // Reset if too far
        if (Math.abs(positions[i * 3]) > 5) {
          positions[i * 3] = 0
          positions[i * 3 + 1] = 0
          positions[i * 3 + 2] = 0
        }
      }
      mesh.current.geometry.attributes.position.needsUpdate = true
    }
  })
  
  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particles.positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial color={color} size={0.08} transparent opacity={0.8} blending={THREE.AdditiveBlending} />
    </points>
  )
}
