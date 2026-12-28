import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import MemoryCard from './MemoryCard';
import ConstellationSystem from './ConstellationSystem';

const MemoryOrbit = ({ memories }) => {
    const group = useRef();

    useFrame((state, delta) => {
        // Slow rotation of the entire system
        if (group.current) {
            group.current.rotation.y += delta * 0.05;
        }
    });

    // Calculate spherical distribution
    const { positions, memoryWithPositions } = React.useMemo(() => {
        if (!memories || memories.length === 0) return { positions: [], memoryWithPositions: [] };
        const count = memories.length;
        const radius = 8;
        const posPoints = [];
        const mems = memories.map((memory, i) => {
            // Distribute points but avoid the very top (North Pole) to keep them in view
            // Original range: -1 to 1. New range: -1 to 0.6
            const mappedY = -1 + (1.6 * i) / (count - 1);
            const phi = Math.acos(mappedY);
            const theta = Math.sqrt(count * Math.PI) * phi;

            const x = radius * Math.cos(theta) * Math.sin(phi);
            const y = radius * Math.sin(theta) * Math.sin(phi);
            const z = radius * Math.cos(phi);
            const pos = [x, y, z];
            posPoints.push(pos);
            return { ...memory, position: pos };
        });
        return { positions: posPoints, memoryWithPositions: mems };
    }, []);

    return (
        <group ref={group}>
            {/* Constellation Lines connecting memories */}
            <ConstellationSystem positions={positions} />

            {memoryWithPositions.map((memory) => (
                <MemoryCard
                    key={memory.id}
                    memory={memory}
                    position={memory.position}
                />
            ))}
        </group>
    );
};

export default MemoryOrbit;
