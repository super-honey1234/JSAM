import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const WarpStars = ({ active }) => {
    const count = 2000;
    const mesh = useRef();

    // Create random positions for stars
    const [positions] = React.useState(() => {
        const pos = new Float32Array(count * 3);
        const sizes = new Float32Array(count);
        for (let i = 0; i < count; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 100;
            pos[i * 3 + 1] = (Math.random() - 0.5) * 100;
            pos[i * 3 + 2] = (Math.random() - 0.5) * 100; // Depth
            sizes[i] = Math.random();
        }
        return { pos, sizes };
    });

    useFrame((state, delta) => {
        if (!mesh.current || !active) return;

        // Improve this to make them move towards camera (z positive)
        // or away (z negative). "Collapse inward" might mean moving towards center or camera moving fast.
        // Let's make camera move fast -> stars move Z positive

        const speed = 50 * delta;

        const positions = mesh.current.geometry.attributes.position.array;

        for (let i = 0; i < count; i++) {
            positions[i * 3 + 2] += speed; // Move towards camera

            // Reset if behind camera
            if (positions[i * 3 + 2] > 20) {
                positions[i * 3 + 2] = -100;
                // Randomize X/Y again for variety
                positions[i * 3] = (Math.random() - 0.5) * 100;
                positions[i * 3 + 1] = (Math.random() - 0.5) * 100;
            }
        }

        mesh.current.geometry.attributes.position.needsUpdate = true;
    });

    // Only render if active (or fading out)
    if (!active) return null;

    return (
        <points ref={mesh}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={positions.pos}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.2}
                color="#ffffff"
                transparent
                opacity={0.8}
                sizeAttenuation={true}
                blending={THREE.AdditiveBlending}
            />
        </points>
    );
};

export default WarpStars;
