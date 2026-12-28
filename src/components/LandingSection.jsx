
import React, { useState, useRef, useEffect } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';
import confetti from 'canvas-confetti';

const LandingSection = ({ onYesClick }) => {
    const [noCount, setNoCount] = useState(0);
    const buttonRef = useRef(null);

    // Spring physics for smooth movement
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const springConfig = { damping: 20, stiffness: 100, mass: 1 };
    const springX = useSpring(x, springConfig);
    const springY = useSpring(y, springConfig);

    const handleYesHover = () => {
        // Subtle particle drift?
    };

    const handleMouseMove = (e) => {
        if (noCount >= 5) return; // Give up earlier to not annoy

        const button = buttonRef.current;
        if (!button) return;

        const rect = button.getBoundingClientRect();
        const buttonCenterX = rect.left + rect.width / 2;
        const buttonCenterY = rect.top + rect.height / 2;

        const distX = e.clientX - buttonCenterX;
        const distY = e.clientY - buttonCenterY;
        const distance = Math.sqrt(distX * distX + distY * distY);

        const radius = 200; // Smaller radius

        if (distance < radius) {
            const angle = Math.atan2(distY, distX);
            const force = (radius - distance) * 0.5; // Gentler force

            const moveX = Math.cos(angle) * -force;
            const moveY = Math.sin(angle) * -force;

            x.set(x.get() + moveX);
            y.set(y.get() + moveY);

            if (Math.random() > 0.95) setNoCount(prev => prev + 1);
        }
    };

    useEffect(() => {
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [noCount]);

    const getNoText = () => {
        const texts = [
            "No", "Are you sure?", "Really?",
            "Think again", "Please?", "💔"
        ];
        return texts[Math.min(noCount, texts.length - 1)];
    };

    // Animation Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.05, delayChildren: 0.5 }
        }
    };

    const letterVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.2, 0.65, 0.3, 0.9] }
        }
    };

    const titleText1 = "Will you be my";
    const titleText2 = "Valentine?";

    return (
        <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden z-20">
            <div className="container mx-auto px-6 text-center relative pointer-events-none z-30">

                {/* Elegant Typography Animation */}
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={containerVariants}
                    className="mb-24"
                >
                    <h1 className="editorial-text text-5xl md:text-7xl lg:text-8xl text-champagne font-light tracking-wide leading-tight">
                        {titleText1.split("").map((char, index) => (
                            <motion.span key={index} variants={letterVariants}>
                                {char === " " ? "\u00A0" : char}
                            </motion.span>
                        ))}
                        <br />
                        <span className="italic font-serif text-softPink opacity-90">
                            {titleText2.split("").map((char, index) => (
                                <motion.span key={index + 100} variants={letterVariants}>
                                    {char === " " ? "\u00A0" : char}
                                </motion.span>
                            ))}
                        </span>
                    </h1>
                </motion.div>

                {/* Buttons Container */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.5, duration: 1 }}
                    className="relative flex flex-row items-center justify-center gap-12 pointer-events-auto"
                >
                    {/* YES BUTTON - Minimal Luxury */}
                    <motion.button
                        whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                        whileTap={{ scale: 0.98 }}
                        onClick={onYesClick}
                        onMouseEnter={handleYesHover}
                        className="px-12 py-4 bg-transparent border border-champagne/30 text-champagne text-xl md:text-2xl font-light tracking-[0.2em] uppercase rounded-sm hover:border-champagne hover:shadow-[0_0_30px_rgba(255,236,209,0.2)] transition-all duration-500 backdrop-blur-sm"
                    >
                        Yes
                    </motion.button>

                    {/* NO BUTTON */}
                    {noCount < 6 ? (
                        <motion.div
                            ref={buttonRef}
                            style={{ x: springX, y: springY }}
                        >
                            <button
                                className="px-8 py-4 text-white/50 text-sm font-light tracking-widest uppercase hover:text-white transition-colors"
                            >
                                {getNoText()}
                            </button>
                        </motion.div>
                    ) : (
                        <motion.button
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            onClick={onYesClick}
                            className="px-8 py-4 text-softPink/70 text-sm font-light tracking-widest uppercase hover:text-softPink transition-colors"
                        >
                            Okay, fine. Yes.
                        </motion.button>
                    )}
                </motion.div>

            </div>
        </section>
    );
};

export default LandingSection;
