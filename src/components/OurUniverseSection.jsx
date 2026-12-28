import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Camera, Coffee, Star } from 'lucide-react';

const milestones = [
    {
        date: "The Beginning",
        title: "When We Met",
        desc: "A spark that ignited a universe.",
        icon: <Star className="w-6 h-6 text-gold" />
    },
    {
        date: "First Date",
        title: "Coffee & Chaos",
        desc: "Nervous laughter and perfect moments.",
        icon: <Coffee className="w-6 h-6 text-softPink" />
    },
    {
        date: "Memories",
        title: "Our Adventures",
        desc: "Collecting moments, one photo at a time.",
        icon: <Camera className="w-6 h-6 text-blue-400" />
    },
    {
        date: "Today",
        title: "Falling Deeper",
        desc: "Every day with you is my favorite day.",
        icon: <Heart className="w-6 h-6 text-red-500" />
    }
];

const TimelineItem = ({ item, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className={`flex items-center w-full mb-16 ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}
        >
            <div className="w-5/12"></div>
            <div className="z-20 flex items-center order-1 bg-deepPurple shadow-xl w-12 h-12 rounded-full border-4 border-softPink justify-center">
                {item.icon}
            </div>
            <div className={`w-5/12 px-6 py-4 rounded-xl glass-panel ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                <h3 className="mb-1 font-bold text-gray-400 text-sm">{item.date}</h3>
                <h2 className="text-2xl font-bold text-white mb-2">{item.title}</h2>
                <p className="text-gray-300 leading-relaxed">
                    {item.desc}
                </p>
            </div>
        </motion.div>
    );
};

const OurUniverseSection = () => {
    return (
        <section className="min-h-screen py-24 relative z-10 container mx-auto px-4">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="text-center mb-24"
            >
                <h2 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-softPink mb-4">
                    Our Universe
                </h2>
                <p className="text-gray-400 text-lg">A timeline of us.</p>
            </motion.div>

            <div className="relative wrap overflow-hidden p-4 h-full">
                <div className="border-2-2 absolute border-opacity-20 border-white h-full border text-white left-1/2 ml-[-1px] transform -translate-x-1/2"></div>
                {milestones.map((item, index) => (
                    <TimelineItem key={index} item={item} index={index} />
                ))}
            </div>

            {/* Floating Photo Frames Placeholder - could be expanded with actual images */}
            <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
                {[1, 2, 3].map((i) => (
                    <motion.div
                        key={i}
                        whileHover={{ scale: 1.05, rotate: Math.random() * 4 - 2 }}
                        className="h-64 glass-panel rounded-lg flex items-center justify-center text-gray-500"
                    >
                        <span className="text-4xl opacity-20">Photo {i}</span>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default OurUniverseSection;
