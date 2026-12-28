import React, { useState } from 'react';
import { motion } from 'framer-motion';

const TARGET_HASH = '38f18d4e33276a96f82d281b9ec217bab6c2c391a3607ae4190c0606420be206';

export default function AuthScreen({ onAuthenticated }) {
    const [key, setKey] = useState('');
    const [error, setError] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Calculate SHA-256 hash
        const encoder = new TextEncoder();
        const data = encoder.encode(key);
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

        if (hashHex === TARGET_HASH) {
            setError(false);
            onAuthenticated();
        } else {
            setError(true);
            setKey('');
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-cosmicBlack text-champagne">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="w-full max-w-sm p-8 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 shadow-2xl"
            >
                <h1 className="text-3xl editorial-text text-center text-transparent bg-clip-text bg-gradient-to-r from-hotPink to-purple-500 mb-6 drop-shadow-glow">
                    What are the magic words?
                </h1>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input
                        type="password"
                        value={key}
                        onChange={(e) => setKey(e.target.value)}
                        placeholder="Enter the magic words..."
                        className="w-full px-4 py-3 bg-black/50 border border-white/20 rounded-lg text-champagne focus:outline-none focus:border-hotPink focus:ring-1 focus:ring-hotPink transition-all"
                    />
                    {error && (
                        <p className="text-red-400 text-sm text-center animate-pulse">
                            Incorrect.
                        </p>
                    )}
                    <button
                        type="submit"
                        className="w-full py-3 mt-2 bg-gradient-to-r from-hotPink to-purple-600 rounded-lg text-white font-medium tracking-wide hover:opacity-90 transition-opacity flex justify-center items-center gap-2"
                    >
                        Enter
                    </button>
                </form>
            </motion.div>
        </div>
    );
}
