import { useRef, useMemo } from 'react';
import { Mesh, ShaderMaterial } from 'three';
import { useFrame } from '@react-three/fiber';

interface LCLensModelProps {
  voltage: number; // 0-10V
}

export default function LCLensModel({ voltage }: LCLensModelProps) {
  const lensRef = useRef<Mesh<BufferGeometry, ShaderMaterial>>(null);
  
  // Shader material for LC lens effect
  const shaderMaterial = useMemo(() => {
    return new ShaderMaterial({
      uniforms: {
        voltage: { value: voltage },
        time: { value: 0 },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormal;
        void main() {
          vUv = uv;
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float voltage;
        uniform float time;
        varying vec2 vUv;
        varying vec3 vNormal;
        
        void main() {
          // Simulate LC orientation based on voltage
          float orientation = voltage / 10.0;
          
          // Create interference pattern
          vec2 center = vec2(0.5, 0.5);
          float dist = distance(vUv, center);
          float pattern = sin(dist * 20.0 - orientation * 10.0 + time) * 0.5 + 0.5;
          
          // Blue tint with voltage-dependent intensity
          vec3 color = mix(
            vec3(0.2, 0.4, 0.8),
            vec3(0.4, 0.6, 1.0),
            pattern * orientation
          );
          
          // Fresnel effect
          float fresnel = pow(1.0 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.0);
          color += fresnel * 0.3;
          
          gl_FragColor = vec4(color, 0.7);
        }
      `,
      transparent: true,
    });
  }, [voltage]);

  useFrame((state) => {
    if (lensRef.current) {
      lensRef.current.material.uniforms.time.value = state.clock.elapsedTime;
      lensRef.current.material.uniforms.voltage.value = voltage;
    }
  });

  return (
    <group>
      {/* LC Lens */}
      <mesh ref={lensRef}>
        <cylinderGeometry args={[1, 1, 0.1, 64]} rotation={[Math.PI / 2, 0, 0]} />
        <primitive object={shaderMaterial} attach="material" />
      </mesh>
      
      {/* Housing */}
      <mesh>
        <torusGeometry args={[1.05, 0.08, 16, 64]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Electrodes */}
      <mesh position={[0, 0, -0.06]}>
        <ringGeometry args={[0.9, 1.0, 32]} />
        <meshStandardMaterial color="#ffd700" metalness={1.0} roughness={0.1} />
      </mesh>
      <mesh position={[0, 0, 0.06]}>
        <ringGeometry args={[0.9, 1.0, 32]} />
        <meshStandardMaterial color="#ffd700" metalness={1.0} roughness={0.1} />
      </mesh>
    </group>
  );
}
