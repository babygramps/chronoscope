'use client';

import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useTimelineStore } from '@/store/timeline';

export function Scrubber() {
    const { currentIndex, setCurrentIndex, weatherData } = useTimelineStore();
    const constraintsRef = useRef<HTMLDivElement>(null);
    const [width, setWidth] = useState(0); // Viewport width

    // Logic: 
    // We want the scrubber to represent the "viewer" moving relative to a fixed timeline strip 
    // OR the strip moving relative to a fixed viewer.
    // Ghibli style: A fixed "Lens" in the center, and we drag the film strip left/right.

    const ITEM_WIDTH = 60; // Pixels per hour/tick
    const stripWidth = weatherData.length * ITEM_WIDTH;

    // We'll use a negative x value to represent moving forward in time
    const x = useMotionValue(0);

    // Sync x with currentIndex changes (if changed from elsewhere, e.g. arrows)
    useEffect(() => {
        // Center the current index
        // If index 0, x = 0 (or centered offset)
        // If index 1, x = -ITEM_WIDTH
        const targetX = -(currentIndex * ITEM_WIDTH);
        x.set(targetX);
    }, [currentIndex, ITEM_WIDTH, x]);

    // Handle Drag End to snap to nearest tick
    const handleDragEnd = () => {
        const currentX = x.get();
        const index = Math.round(-currentX / ITEM_WIDTH);
        const clampedIndex = Math.max(0, Math.min(index, weatherData.length - 1));
        setCurrentIndex(clampedIndex);
    };

    return (
        <div className="relative w-full max-w-3xl h-24 overflow-hidden bg-slate-200/50 backdrop-blur-sm rounded-xl border border-white/20 shadow-lg select-none">

            {/* The Central Lens / Indicator */}
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-red-500/80 z-20 shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 border-2 border-slate-800 rounded-full z-10 pointer-events-none opacity-20" />

            {/* The Draggable Strip */}
            <motion.div
                ref={constraintsRef}
                className="absolute top-0 bottom-0 flex items-center cursor-grab active:cursor-grabbing left-1/2 will-change-transform"
                style={{ x }}
                drag="x"
                dragConstraints={{
                    left: -stripWidth + ITEM_WIDTH,
                    right: 0
                }}
                onDragEnd={handleDragEnd}
            // While dragging, update index purely for visual feedback or wait?
            // Let's rely on dragEnd for state commit (debouncing handles the rest)
            >
                {weatherData.map((event, i) => (
                    <div
                        key={i}
                        className="flex flex-col items-center justify-center h-full border-l border-slate-400/30"
                        style={{ width: ITEM_WIDTH }}
                    >
                        {/* Hour Tick */}
                        <span className="text-[10px] font-mono text-slate-600 font-bold">
                            {new Date(event.time).getHours()}:00
                        </span>

                        {/* Weather Icon (Emoji for now) */}
                        <span className="text-xl opacity-70 filter grayscale hover:grayscale-0 transition-all">
                            {event.isDay ? (event.weatherCode < 3 ? '☀️' : '☁️') : '🌙'}
                        </span>
                    </div>
                ))}
            </motion.div>

            {/* Instruction Overlay */}
            <div className="absolute bottom-1 left-2 text-[9px] text-slate-400 uppercase tracking-widest font-bold pointer-events-none">
                Time Shift
            </div>
        </div>
    );
}
