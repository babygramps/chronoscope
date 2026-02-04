'use client';

import { motion } from 'framer-motion';

export function SootSprite() {
    return (
        <div className="relative w-12 h-12 flex items-center justify-center">
            {/* Body */}
            <motion.div
                className="absolute w-full h-full bg-black rounded-full blur-[2px]"
                animate={{
                    scale: [1, 1.1, 0.9, 1],
                    borderRadius: ["50%", "45%", "55%", "50%"],
                }}
                transition={{
                    duration: 0.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            >
                {/* Fur Spikes (simulated with pseudo-elements or multiple layers if needed, keeping simple for now) */}
            </motion.div>

            {/* Eyes */}
            <div className="absolute flex gap-2 mb-1">
                <motion.div
                    className="w-3 h-3 bg-white rounded-full flex items-center justify-center"
                    animate={{ scaleY: [1, 0.1, 1] }}
                    transition={{ delay: 2, duration: 0.15, repeat: Infinity, repeatDelay: 3 }}
                >
                    <div className="w-1 h-1 bg-black rounded-full" />
                </motion.div>
                <motion.div
                    className="w-3 h-3 bg-white rounded-full flex items-center justify-center"
                    animate={{ scaleY: [1, 0.1, 1] }}
                    transition={{ delay: 2, duration: 0.15, repeat: Infinity, repeatDelay: 3 }}
                >
                    <div className="w-1 h-1 bg-black rounded-full" />
                </motion.div>
            </div>
        </div>
    );
}
