
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const stories = [
    {
        year: "2023",
        title: "First Spark",
        text: "The moment the universe shifted.",
        align: "left"
    },
    {
        year: "2024",
        title: "Discovery",
        text: "Exploring the galaxy of us.",
        align: "right"
    },
    {
        year: "Always",
        title: "Infinity",
        text: "A journey with no end.",
        align: "center"
    }
];

const StoryItem = ({ item, index }) => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);

    return (
        <div ref={ref} className={`min-h-[80vh] flex items-center justify-center relative perspective-1000 ${item.align === 'left' ? 'md:justify-start md:pl-32' :
                item.align === 'right' ? 'md:justify-end md:pr-32' : 'justify-center'
            }`}>
            <motion.div
                style={{ y, opacity, scale }}
                className="glass-subtle p-12 max-w-xl rounded-none border-l-2 border-champagne/20 bg-gradient-to-br from-deepViolet/30 to-transparent backdrop-blur-md"
            >
                <span className="editorial-text text-6xl text-white/5 absolute -top-8 -left-4 font-bold select-none z-[-1]">
                    {item.year}
                </span>
                <h2 className="editorial-text text-4xl md:text-5xl text-champagne mb-6 relative">
                    {item.title}
                </h2>
                <p className="font-sans text-lg md:text-xl text-gray-300 font-light leading-relaxed">
                    {item.text}
                </p>
            </motion.div>
        </div>
    );
};

const StorySection = () => {
    return (
        <section className="relative z-10 py-32 overflow-hidden">
            {/* Vertical Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-champagne/20 to-transparent hidden md:block" />

            <div className="container mx-auto px-6">
                {stories.map((story, i) => (
                    <StoryItem key={i} item={story} index={i} />
                ))}
            </div>
        </section>
    );
};

export default StorySection;
