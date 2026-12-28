import React, { useState, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Image, Text, useCursor, useVideoTexture } from '@react-three/drei';
import * as THREE from 'three';
import { easing } from 'maath';

const VideoMaterial = ({ url }) => {
    const texture = useVideoTexture(url);
    return <meshBasicMaterial map={texture} toneMapped={false} />;
};

const MemoryCard = ({ memory, position, rotation }) => {
    const group = useRef();
    const [hovered, setHovered] = useState(false);
    useCursor(hovered);

    useFrame((state, delta) => {
        // Smooth scaling on hover
        easing.damp3(group.current.scale, hovered ? 1.2 : 1, 0.1, delta);
        group.current.lookAt(state.camera.position);
    });

    return (
        <group
            ref={group}
            position={position}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
        >
            {/* Frame/Background */}
            <mesh position={[0, 0, -0.05]}>
                <planeGeometry args={[3.2, 4.2]} />
                <meshStandardMaterial
                    color="#1a0b2e"
                    emissive="#ff006e"
                    emissiveIntensity={hovered ? 0.5 : 0}
                    transparent
                    opacity={0.8}
                />
            </mesh>

            {/* Content */}
            {memory.type === 'video' ? (
                <mesh scale={[3, 4, 1]}>
                    <planeGeometry />
                    <React.Suspense fallback={<meshBasicMaterial color="black" />}>
                        <VideoMaterial url={memory.url} />
                    </React.Suspense>
                </mesh>
            ) : (
                <Image
                    url={memory.url}
                    transparent
                    scale={[3, 4, 1]}
                    toneMapped={false}
                />
            )}


        </group>
    );
};

export default MemoryCard;
