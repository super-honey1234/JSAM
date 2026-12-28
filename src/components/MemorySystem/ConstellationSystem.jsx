import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const ConstellationSystem = ({ positions }) => {
    const linesRef = useRef();

    const geometry = useMemo(() => {
        const geo = new THREE.BufferGeometry();
        // Create lines connecting localized clusters or just random connections
        // For now, let's just connect every point to its nearest 2 neighbors to form a web

        const points = [];

        for (let i = 0; i < positions.length; i++) {
            const p1 = new THREE.Vector3(...positions[i]);
            // Find nearest
            let nearest = [];
            for (let j = 0; j < positions.length; j++) {
                if (i === j) continue;
                const p2 = new THREE.Vector3(...positions[j]);
                const dist = p1.distanceTo(p2);
                nearest.push({ idx: j, dist });
            }
            nearest.sort((a, b) => a.dist - b.dist);

            // Connect to top 2
            for (let k = 0; k < Math.min(2, nearest.length); k++) {
                const p2 = new THREE.Vector3(...positions[nearest[k].idx]);
                points.push(p1);
                points.push(p2);
            }
        }

        geo.setFromPoints(points);
        return geo;
    }, [positions]);

    return (
        <lineSegments ref={linesRef}>
            <primitive object={geometry} />
            <lineBasicMaterial color="#ffffff" transparent opacity={0.1} />
        </lineSegments>
    );
};

export default ConstellationSystem;
