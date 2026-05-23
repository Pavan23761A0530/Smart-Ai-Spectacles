import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei';
import { Suspense, ReactNode } from 'react';
import { Loader2 } from 'lucide-react';

interface SceneProps {
  children: ReactNode;
  cameraPosition?: [number, number, number];
  enableZoom?: boolean;
  autoRotate?: boolean;
}

function SceneLoader() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-background/50">
      <Loader2 className="w-8 h-8 text-primary animate-spin" />
    </div>
  );
}

export default function Scene({
  children,
  cameraPosition = [0, 0, 5],
  enableZoom = true,
  autoRotate = false,
}: SceneProps) {
  return (
    <div className="w-full h-full canvas-container">
      <Canvas>
        <PerspectiveCamera makeDefault position={cameraPosition} />
        
        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
        <pointLight position={[-10, -10, -5]} intensity={0.5} />
        
        {/* Environment HDRI */}
        <Environment preset="city" />
        
        {/* Controls */}
        <OrbitControls
          enableZoom={enableZoom}
          enablePan={false}
          autoRotate={autoRotate}
          autoRotateSpeed={0.5}
          maxPolarAngle={Math.PI / 1.5}
          minPolarAngle={Math.PI / 3}
        />
        
        {/* Scene content */}
        <Suspense fallback={null}>
          {children}
        </Suspense>
      </Canvas>
      
      {/* Fallback loader overlay */}
      <Suspense fallback={<SceneLoader />}>
        <div style={{ display: 'none' }} />
      </Suspense>
    </div>
  );
}
