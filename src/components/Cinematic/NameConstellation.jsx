import React from 'react';
import { Text, Sparkles } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';

const NameConstellation = () => {
    // In a real app, this would be a prop or config
    const name = "VALENTINE";

    return (
        <group position={[0, 0, -15]}>
            <Text
                color="#ffecd1"
                fontSize={5}
                maxWidth={20}
                lineHeight={1}
                letterSpacing={0.05}
                textAlign="center"
                font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
                anchorX="center"
                anchorY="middle"
                fillOpacity={0} // Invisible fill
                strokeWidth={0.02}
                strokeColor="#ffecd1"
                strokeOpacity={0.5}
            >
                {name}
            </Text>

            {/* Add sparkles around user name to simulate stars forming it */}
            <Sparkles
                count={100}
                scale={[15, 5, 1]}
                size={5}
                speed={0.2}
                opacity={0.8}
                color="#ff006e"
            />
        </group>
    );
};

export default NameConstellation;
