'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ReactNode } from 'react';
import { SootSprite } from './SootSprite';

interface MainCanvasProps {
    children?: ReactNode; // Made optional to simplify "slot" usage patterns if needed
    currentImage?: string | null;
    baseComponent?: ReactNode; // The "StreetViewFetcher" or fallback 
    isGenerating?: boolean;
}

export function MainCanvas({ currentImage, baseComponent, isGenerating }: MainCanvasProps) {
    return (
        <motion.div
            className="relative w-full h-[60vh] md:h-[80vh] bg-slate-900 border-4 border-amber-100 rounded-sm shadow-2xl overflow-hidden group"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            {/* Layer 0: Base / Fallback (Always there, but covered by currentImage) */}
            <div className="absolute inset-0 z-0">
                {baseComponent}
            </div>

            {/* Layer 1: Generated Art (Cross-fade) */}
            <AnimatePresence>
                {currentImage && (
                    <motion.div
                        key={currentImage} // Key change triggers the animation
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.2, ease: "easeInOut" }}
                        className="absolute inset-0 z-10"
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={currentImage} alt="Miyazaki Art" className="w-full h-full object-cover" />
                    </motion.div>
                )}
            </AnimatePresence>


            {/* Layer 2: Loading State (Soot Sprite) */}
            <AnimatePresence>
                {isGenerating && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        className="absolute right-4 bottom-4 z-20"
                    >
                        <SootSprite />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Overlay Effects (Vignette, Grain) */}
            <div className="absolute inset-0 z-30 pointer-events-none bg-radial-gradient from-transparent to-black/30 mix-blend-multiply" />

            {/* Film Grain (CSS trick) */}
            <div className="absolute inset-0 z-30 pointer-events-none opacity-[0.03] mix-blend-overlay"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")` }}
            />

        </motion.div>
    );
}
