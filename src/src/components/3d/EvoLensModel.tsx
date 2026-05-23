import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh } from 'three';
import { RoundedBox } from '@react-three/drei';

// Placeholder 3D model - replace with actual glTF when available
export default function EvoLensModel() {
  const groupRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Frame */}
      <RoundedBox args={[3, 0.6, 0.2]} radius={0.05} smoothness={4} position={[0, 0, 0]}>
        <meshStandardMaterial color="#1a1a2e" metalness={0.8} roughness={0.2} />
      </RoundedBox>
      
      {/* Lenses */}
      <mesh position={[-0.9, 0, 0.1]}>
        <cylinderGeometry args={[0.4, 0.4, 0.05, 32]} rotation={[Math.PI / 2, 0, 0]} />
        <meshPhysicalMaterial
          color="#4a90e2"
          transparent
          opacity={0.6}
          metalness={0.1}
          roughness={0.1}
          transmission={0.9}
          thickness={0.5}
        />
      </mesh>
      <mesh position={[0.9, 0, 0.1]}>
        <cylinderGeometry args={[0.4, 0.4, 0.05, 32]} rotation={[Math.PI / 2, 0, 0]} />
        <meshPhysicalMaterial
          color="#4a90e2"
          transparent
          opacity={0.6}
          metalness={0.1}
          roughness={0.1}
          transmission={0.9}
          thickness={0.5}
        />
      </mesh>
      
      {/* IR Sensor */}
      <mesh position={[1.2, 0.2, 0]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#ff3366" emissive="#ff3366" emissiveIntensity={0.5} />
      </mesh>
      
      {/* Temple arms */}
      <RoundedBox args={[0.15, 0.15, 2]} radius={0.03} position={[-1.5, 0, -1]} rotation={[0, -0.3, 0]}>
        <meshStandardMaterial color="#1a1a2e" metalness={0.6} roughness={0.3} />
      </RoundedBox>
      <RoundedBox args={[0.15, 0.15, 2]} radius={0.03} position={[1.5, 0, -1]} rotation={[0, 0.3, 0]}>
        <meshStandardMaterial color="#1a1a2e" metalness={0.6} roughness={0.3} />
      </RoundedBox>
    </group>
  );
}

// Note: Replace this placeholder with actual glTF model:
// import { useGLTF } from '@react-three/drei';
// const { scene } = useGLTF('/models/evo-lens.glb');
// return <primitive object={scene} />;
