import { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh, BufferGeometry } from 'three';
import { Text } from '@react-three/drei';

interface WavefrontSimulationProps {
  showIRBeam: boolean;
  showSpots: boolean;
  snr: number;
}

export default function WavefrontSimulation({ showIRBeam, showSpots, snr }: WavefrontSimulationProps) {
  const beamRef = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);

  // Generate Shack-Hartmann spots with displacement
  const spots = useMemo(() => {
    const gridSize = 8;
    const spacing = 0.3;
    const noiseLevel = (100 - snr) / 1000;
    
    return Array.from({ length: gridSize * gridSize }, (_, i) => {
      const x = (i % gridSize - gridSize / 2) * spacing;
      const y = (Math.floor(i / gridSize) - gridSize / 2) * spacing;
      
      // Simulate aberration displacement
      const dx = Math.sin(x * 2) * 0.05 + (Math.random() - 0.5) * noiseLevel;
      const dy = Math.cos(y * 2) * 0.05 + (Math.random() - 0.5) * noiseLevel;
      
      return { x: x + dx, y: y + dy, intensity: 0.5 + Math.random() * 0.5 };
    });
  }, [snr]);

  useFrame((state) => {
    if (beamRef.current && showIRBeam) {
      beamRef.current.material.opacity = 0.3 + Math.sin(state.clock.elapsedTime * 3) * 0.2;
    }
  });

  return (
    <group>
      {/* Eye model */}
      <mesh position={[0, 0, 0]} onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial
          color={hovered ? '#3a7bc8' : '#2a5a8a'}
          metalness={0.3}
          roughness={0.4}
        />
      </mesh>
      
      {/* Pupil */}
      <mesh position={[0, 0, 0.99]}>
        <circleGeometry args={[0.3, 32]} />
        <meshBasicMaterial color="#000000" />
      </mesh>
      
      {/* IR Beam */}
      {showIRBeam && (
        <mesh ref={beamRef} position={[-2, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 2, 16]} />
          <meshBasicMaterial color="#ff3366" transparent opacity={0.5} />
        </mesh>
      )}
      
      {/* Shack-Hartmann spots */}
      {showSpots && (
        <group position={[-1.5, 0, 0]}>
          {spots.map((spot, i) => (
            <mesh key={i} position={[0, spot.x, spot.y]}>
              <circleGeometry args={[0.02, 16]} />
              <meshBasicMaterial color="#00ff88" opacity={spot.intensity} transparent />
            </mesh>
          ))}
        </group>
      )}
      
      {/* Label */}
      <Text
        position={[0, -1.5, 0]}
        fontSize={0.15}
        color="#ffffff"
        anchorX="center"
      >
        Wavefront Analysis
      </Text>
    </group>
  );
}
