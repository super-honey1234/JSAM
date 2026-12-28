import React from 'react';
import { useThree } from '@react-three/fiber';
import { OrbitControls, Stars, Sparkles } from '@react-three/drei';
import UniverseSphere from './UniverseSphere';
import { universes } from '../../config/universes';

const MultiverseOverview = ({ onSelectUniverse }) => {
    return (
        <group>
            {/* Ambient Space Particles */}
            <Sparkles count={800} scale={20} size={2} speed={0.4} opacity={0.6} color="#ffffff" />
            <Sparkles count={400} scale={10} size={4} speed={0.2} opacity={0.4} color="#ff006e" />

            {/* Center the group significantly to ensure all spheres are visible */}
            <group position={[0, -1, 0]}>
                {/* Render all Universes */}
                {universes.map((u) => (
                    <UniverseSphere
                        key={u.id}
                        universe={u}
                        onSelect={onSelectUniverse}
                    />
                ))}
            </group>

            <OrbitControls
                enableZoom={false}
                enablePan={false} // Disable pan to keep scene centered
                autoRotate
                autoRotateSpeed={0.5} // Slightly faster for dynamism
                minPolarAngle={Math.PI / 2 - 0.4} // Allow more vertical tilt
                maxPolarAngle={Math.PI / 2 + 0.4}
            />
        </group>
    );
};

export default MultiverseOverview;
