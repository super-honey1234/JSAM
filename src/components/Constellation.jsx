
import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sparkles, PointMaterial, Points } from '@react-three/drei';
import * as THREE from 'three';

const Constellation = ({ points }) => {
    const groupRef = useRef();

    // Convert points to Float32Array
    const particlesPosition = useMemo(() => {
        const float32 = new Float32Array(points.length * 3);
        points.forEach((p, i) => {
            float32[i * 3] = p[0];
            float32[i * 3 + 1] = p[1];
            float32[i * 3 + 2] = p[2];
        });
        return float32;
    }, [points]);

    useFrame((state) => {
        if (groupRef.current) {
            const t = state.clock.getElapsedTime();
            // Gentle, elegant rotation
            groupRef.current.rotation.y = t * 0.05;
            // Breathing animation
            const breathing = Math.sin(t * 1) * 0.05 + 1;
            groupRef.current.scale.setScalar(breathing);
        }
    });

    return (
        <group ref={groupRef}>
            {/* 
         LAYER 1: The Core Structure (Hot Pink)
         Defined points, steady and clear.
      */}
            <Points positions={particlesPosition} stride={3} frustumCulled={false}>
                <PointMaterial
                    transparent
                    color="#ff006e"
                    size={0.2} // Final visible elegance
                    sizeAttenuation={true}
                    depthWrite={false}
                    blending={THREE.AdditiveBlending}
                    opacity={1}
                />
            </Points>

            {/* 
         LAYER 2: Champagne Stardust (Subtle & Classy)
         Slightly larger, lower opacity for depth.
      */}
            <Points positions={particlesPosition} stride={3} frustumCulled={false}>
                <PointMaterial
                    transparent
                    color="#e2d1c3"
                    size={0.15}
                    sizeAttenuation={true}
                    depthWrite={false}
                    blending={THREE.AdditiveBlending}
                    opacity={0.4}
                />
            </Points>

            {/* 
         LAYER 3: Ambient Twinkle (Gold)
         Surrounding area with gentle floating sparkles.
         Replaced "weird red" with Gold.
      */}
            <Sparkles
                count={300}
                scale={12}
                size={3}
                speed={0.3}
                opacity={0.6}
                color="#ffbe0b"
                noise={0.5} // Adds natural variation
            />
        </group>
    );
};

export default Constellation;
