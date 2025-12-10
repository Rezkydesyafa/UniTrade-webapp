import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PresentationControls, Float } from '@react-three/drei';

const UmbrellaModel = (props) => {
  const groupRef = useRef();

  useFrame((state, delta) => {
    // Gentle floating rotation
    if (groupRef.current) {
        groupRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <group ref={groupRef} {...props} dispose={null}>
      {/* Canopy */}
      <mesh position={[0, 1, 0]}>
        <coneGeometry args={[1.8, 1, 8]} />
        <meshStandardMaterial color="#FF69B4" roughness={0.4} metalness={0.1} />
      </mesh>
      
      {/* Handle Shaft */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 2.5, 32]} />
        <meshStandardMaterial color="#E0E0E0" roughness={0.1} metalness={0.8} />
      </mesh>

       {/* Handle Curved part (Simplified as a torus section or just a small sphere at bottom) */}
       <mesh position={[0, -1.25, 0]}>
          <sphereGeometry args={[0.15, 32, 32]} />
          <meshStandardMaterial color="#333" />
       </mesh>
    </group>
  );
};

const Umbrella3D = () => {
  return (
    <div className="w-full h-full relative cursor-grab active:cursor-grabbing">
      <Canvas shadows camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <PresentationControls 
                global 
                config={{ mass: 2, tension: 500 }} 
                snap={{ mass: 4, tension: 1500 }} 
                rotation={[0, 0.3, 0]} 
                polar={[-Math.PI / 4, Math.PI / 4]} 
                azimuth={[-Math.PI / 4, Math.PI / 4]}
            >
                <UmbrellaModel rotation={[0.4, 0, 0]} scale={1.2} />
            </PresentationControls>
        </Float>
      </Canvas>
    </div>
  );
};

export default Umbrella3D;
