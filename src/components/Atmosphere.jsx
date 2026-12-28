
import React from 'react';
import { useThree } from '@react-three/fiber';
import { Cloud } from '@react-three/drei';

const Atmosphere = () => {
    return (
        <>
            <color attach="background" args={['#050510']} />
            <fog attach="fog" args={['#050510', 10, 50]} />
            <ambientLight intensity={0.2} />

            {/* Subtle Nebula */}
            <Cloud
                opacity={0.1}
                speed={0.1} // Slower speed
                width={20}
                depth={1.5}
                segments={20}
                color="#1a0b2e" // Nebula Violet
                position={[0, -10, -15]}
            />
            <Cloud
                opacity={0.05}
                speed={0.1}
                width={10}
                depth={2}
                segments={10}
                color="#ffadad" // Soft Pink
                position={[10, 5, -20]}
            />
        </>
    );
};

export default Atmosphere;
