
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const FinalSection = ({ title }) => {

    return (
        <section className="min-h-screen flex items-center justify-center relative z-10">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-center"
            >
                <motion.h1
                    initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
                    whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    className="editorial-text text-5xl md:text-7xl text-champagne mb-8 mix-blend-screen px-4"
                >
                    {title}
                </motion.h1>
            </motion.div>
        </section>
    );
};

export default FinalSection;
