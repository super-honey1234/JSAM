import React, { useState, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import LandingSection from './components/LandingSection';
import FinalSection from './components/FinalSection';
import Constellation from './components/Constellation';
import Atmosphere from './components/Atmosphere';
import Universe from './components/Universe';
import MultiverseOverview from './components/Multiverse/MultiverseOverview';
import WarpStars from './components/Cinematic/WarpStars';
import { Float, Stars, Text } from '@react-three/drei';
import { getMediaForUniverse } from './config/mediaConfig';
import AuthScreen from './components/AuthScreen';

// Generate Heart Shape Points
const generateHeartPoints = () => {
  const points = [];
  for (let t = 0; t < Math.PI * 2; t += 0.1) {
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    // Scale down and add slight Z variation - increased spread
    points.push([x * 0.15, y * 0.15, (Math.random() - 0.5) * 2]);
  }
  return points;
};

const CameraRig = () => {
  useFrame((state) => {
    // Scroll influence with safety check
    const scrollY = window.scrollY || 0;
    const bodyHeight = document.body.scrollHeight - window.innerHeight;
    const scrollProgress = bodyHeight > 0 ? scrollY / bodyHeight : 0;

    // Mouse influence
    const mouseX = (state.mouse.x * 0.5) || 0;
    const mouseY = (state.mouse.y * 0.5) || 0;

    // Target position - Gentle movement
    const targetX = mouseX;
    const targetY = -scrollProgress * 2 + mouseY; // Reduced vertical movement
    const targetZ = 12; // Fixed safe distance

    state.camera.position.x += (targetX - state.camera.position.x) * 0.05;
    state.camera.position.y += (targetY - state.camera.position.y) * 0.05;
    state.camera.position.z += (targetZ - state.camera.position.z) * 0.05;

    // Look at the heart center
    state.camera.lookAt(0, -1, 0);
  });
  return null;
}

function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const [started, setStarted] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const [selectedUniverse, setSelectedUniverse] = useState(null);

  const heartPoints = useMemo(() => generateHeartPoints(), []);

  // Memoize media for the currently selected universe
  const activeMemories = useMemo(() => {
    if (!selectedUniverse) return [];
    return getMediaForUniverse(selectedUniverse.partitionTag);
  }, [selectedUniverse]);

  // Check local storage on mount
  useEffect(() => {
    const authStatus = localStorage.getItem('honeyverse_unlocked');
    if (authStatus === 'true') {
      setAuthenticated(true);
    }
    const status = localStorage.getItem('valentine_accepted');
    if (status === 'true') {
      setStarted(true);
    }
  }, []);

  const handleAuthenticated = () => {
    localStorage.setItem('honeyverse_unlocked', 'true');
    setAuthenticated(true);
  };

  const handleStart = () => {
    localStorage.setItem('valentine_accepted', 'true');
    setTransitioning(true);

    // Duration of the "Warp"
    setTimeout(() => {
      setStarted(true);
      // Keep transitioning true briefly for the fade in of Overview
      setTimeout(() => setTransitioning(false), 1000);
    }, 2000);
  };

  const handleUniverseSelect = (universe) => {
    setTransitioning(true);
    // Wait for warp animation
    setTimeout(() => {
      setSelectedUniverse(universe);
      setTimeout(() => setTransitioning(false), 1000);
    }, 1500);
  };

  const handleBackToOverview = () => {
    setTransitioning(true);
    setTimeout(() => {
      setSelectedUniverse(null);
      setTimeout(() => setTransitioning(false), 1000);
    }, 1500);
  }

  if (!authenticated) {
    return <AuthScreen onAuthenticated={handleAuthenticated} />;
  }

  return (
    <div className="relative w-full min-h-screen text-champagne selection:bg-hotPink selection:text-white overflow-hidden bg-cosmicBlack">

      {/* 3D Canvas Background */}
      <div className="fixed inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 18], fov: 45 }}>
          <Atmosphere />

          {/* Default Stars */}
          {!transitioning && <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} speed={1} fade />}

          {/* Warp Stars - Only visible during transition */}
          <WarpStars active={transitioning} />

          <ambientLight intensity={0.5} />

          {/* Landing Mode: Heart Constellation */}
          {!started && !transitioning && (
            <>
              <CameraRig />
              <group position={[0, -1, 0]}>
                <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
                  <Constellation points={heartPoints} />
                </Float>
              </group>
            </>
          )}

          {/* Multiverse Overview Mode */}
          {started && !selectedUniverse && !transitioning && (
            <MultiverseOverview onSelectUniverse={handleUniverseSelect} />
          )}

          {/* Universe Experience Mode */}
          {started && selectedUniverse && !transitioning && (
            <Universe memories={activeMemories} />
          )}

        </Canvas>
      </div>

      {/* White Flash Overlay */}
      <AnimatePresence>
        {transitioning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }} // Fade in fast, fade out slow
            className="fixed inset-0 z-50 bg-white pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* HTML Content Overlay */}
      <div className="relative z-10 w-full min-h-screen pointer-events-none">

        {/* Landing UI */}
        <AnimatePresence>
          {!started && !transitioning && (
            <motion.div
              exit={{ opacity: 0, scale: 1.5, filter: "blur(20px)", transition: { duration: 0.8 } }}
              className="absolute inset-0 flex items-center justify-center pointer-events-auto"
            >
              <LandingSection onYesClick={handleStart} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Multiverse UI Overlay */}
        {started && !selectedUniverse && !transitioning && (
          <div className="absolute top-10 w-full text-center pointer-events-none flex flex-col items-center gap-2">
            <motion.h1
              initial={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="editorial-text text-6xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-hotPink via-purple-500 to-indigo-500 animate-gradient mix-blend-screen drop-shadow-glow"
            >
              Honeyverse
            </motion.h1>
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="text-white/50 text-sm tracking-[0.5em] uppercase font-light pd-2"
            >
              Select a Universe
            </motion.h2>
          </div>
        )}

        {/* Universe UI (if any Overlay needed) */}
        {started && selectedUniverse && !transitioning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2, delay: 0.5 }}
            className="absolute inset-0 pointer-events-none flex flex-col justify-between pb-10"
          >
            {/* Back Button */}
            <div className="w-full flex justify-start p-10 pointer-events-auto">
              <button
                onClick={handleBackToOverview}
                className="text-white/30 hover:text-white transition-colors text-xs tracking-widest uppercase"
              >
                ← Return to Honeyverse
              </button>
            </div>

            {/* Final Section / Message */}
            <div className="flex items-end justify-center pb-20">
              <FinalSection title={selectedUniverse.title} />
            </div>

          </motion.div>
        )}

      </div>
    </div>
  );
}

export default App;
