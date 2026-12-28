import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Sparkles, useCursor } from '@react-three/drei';
import * as THREE from 'three';
import { easing } from 'maath';

const UniverseSphere = ({ universe, onSelect }) => {
    const mesh = useRef();
    const [hovered, setHovered] = useState(false);
    useCursor(hovered);

    useFrame((state, delta) => {
        if (!mesh.current) return;

        // Rotation
        mesh.current.rotation.y += delta * 0.2;
        mesh.current.rotation.x += delta * 0.1;

        // Hover Scale
        easing.damp3(mesh.current.scale, hovered ? 1.2 : 1, 0.2, delta);
    });

    return (
        <group position={universe.position}>
            {/* The Wireframe Sphere (Reverted) */}
            <mesh
                ref={mesh}
                onClick={(e) => {
                    e.stopPropagation();
                    onSelect(universe);
                }}
                onPointerOver={(e) => {
                    e.stopPropagation();
                    setHovered(true);
                }}
                onPointerOut={(e) => {
                    setHovered(false);
                }}
            >
                <sphereGeometry args={[1.5, 32, 32]} />
                <meshStandardMaterial
                    color={universe.color}
                    emissive={universe.color}
                    emissiveIntensity={0.8} // Higher intensity
                    wireframe={true}
                    transparent
                    opacity={0.6}
                />
            </mesh>

            {/* Inner "Dazzle" Core */}
            <mesh scale={0.9}>
                <sphereGeometry args={[1.4, 32, 32]} />
                <meshBasicMaterial color={universe.color} transparent opacity={0.1} />
            </mesh>

            {/* Internal Galaxy of Stars - Insanely Dense & Expanded */}
            <Sparkles
                count={1000} // Massive base density
                scale={1.7}  // Extends well beyond the 1.5 radius sphere
                size={2.5}
                speed={0.6}
                opacity={1}
                color="#ffffff"
            />

            {/* Hover Caption */}
            {hovered && (
                <group position={[0, 3, 0]}>
                    <Text
                        position={[0, 0.4, 0]}
                        fontSize={0.5}
                        color={universe.color}
                        anchorX="center"
                        anchorY="middle"
                        outlineWidth={0.02}
                        outlineColor="#000000"
                    >
                        {universe.title}
                    </Text>
                    <Text
                        position={[0, -0.2, 0]}
                        fontSize={0.25}
                        color="white"
                        anchorX="center"
                        anchorY="middle"
                        outlineWidth={0.01}
                        outlineColor="#000000"
                        maxWidth={4} // Wrap text if too long
                        textAlign="center"
                    >
                        {universe.description}
                    </Text>
                </group>
            )}


        </group>
    );
};

export default UniverseSphere;
