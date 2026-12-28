import React, { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { OrbitControls, Sparkles } from '@react-three/drei';
import MemoryOrbit from './MemorySystem/MemoryOrbit';
import NameConstellation from './Cinematic/NameConstellation';

const Universe = ({ memories }) => {
    return (
        <group>
            {/* Ambient Particles */}
            <Sparkles count={500} scale={20} size={2} speed={0.4} opacity={0.5} color="#ffecd1" />

            {/* The Core Experience */}
            <MemoryOrbit memories={memories} />

            {/* Name Constellation */}
            <NameConstellation />

            <OrbitControls
                enableZoom={true}
                enablePan={false}
                autoRotate
                autoRotateSpeed={0.5}
                maxDistance={40} // Increased from 20 to allow seeing the whole structure
                minDistance={5}
            />
        </group>
    );
};

export default Universe;
