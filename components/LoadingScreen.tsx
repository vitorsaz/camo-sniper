'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface LoadingScreenProps {
    onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
    const [progress, setProgress] = useState(0);
    const [loadingText, setLoadingText] = useState('INITIALIZING');

    const loadingTexts = [
        'INITIALIZING',
        'LOADING ASSETS',
        'CALIBRATING SCOPE',
        'ACQUIRING TARGETS',
        'READY TO SNIPE'
    ];

    useEffect(() => {
        const duration = 4000; // 4 seconds
        const interval = 50;
        const increment = (100 / duration) * interval;

        const timer = setInterval(() => {
            setProgress(prev => {
                const newProgress = prev + increment;

                // Update loading text based on progress
                const textIndex = Math.min(
                    Math.floor((newProgress / 100) * loadingTexts.length),
                    loadingTexts.length - 1
                );
                setLoadingText(loadingTexts[textIndex]);

                if (newProgress >= 100) {
                    clearInterval(timer);
                    setTimeout(onComplete, 300);
                    return 100;
                }
                return newProgress;
            });
        }, interval);

        return () => clearInterval(timer);
    }, [onComplete]);

    return (
        <div className="fixed inset-0 z-[9999] bg-[#0a120a] flex flex-col items-center justify-center">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                    backgroundImage: `repeating-linear-gradient(
                        0deg,
                        transparent,
                        transparent 2px,
                        #7cb518 2px,
                        #7cb518 4px
                    )`,
                    backgroundSize: '4px 4px'
                }} />
            </div>

            {/* Logo */}
            <div className="relative mb-8 loading-logo">
                <Image
                    src="/logo.png"
                    alt="CAMO THE SNIPER"
                    width={200}
                    height={200}
                    className="drop-shadow-[0_0_30px_rgba(124,181,24,0.5)]"
                    priority
                />
            </div>

            {/* Title */}
            <h1 className="text-[#7cb518] text-lg md:text-2xl mb-8 tracking-wider">
                CAMO SNIPER
            </h1>

            {/* Loading Bar Container */}
            <div className="w-64 md:w-80">
                {/* Progress bar background */}
                <div className="pixel-box p-2 mb-4">
                    <div className="h-4 bg-[#1a2a1a] border-2 border-[#3a5a2a] relative overflow-hidden">
                        {/* Progress bar fill */}
                        <div
                            className="h-full bg-gradient-to-r from-[#7cb518] to-[#8ed070] transition-all duration-100"
                            style={{ width: `${progress}%` }}
                        />
                        {/* Scanline effect on bar */}
                        <div className="absolute inset-0 opacity-30" style={{
                            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(0,0,0,0.3) 1px, rgba(0,0,0,0.3) 2px)',
                        }} />
                    </div>
                </div>

                {/* Loading text */}
                <div className="text-center">
                    <p className="text-[8px] text-[#6a8a5a] mb-2">{loadingText}</p>
                    <p className="text-[10px] text-[#7cb518]">{Math.floor(progress)}%</p>
                </div>
            </div>

            {/* Bottom text */}
            <p className="absolute bottom-8 text-[6px] text-[#3a5a3a]">
                One shot. One kill~
            </p>

            {/* Corner decorations */}
            <div className="absolute top-4 left-4 w-8 h-8 border-l-4 border-t-4 border-[#7cb518] opacity-50" />
            <div className="absolute top-4 right-4 w-8 h-8 border-r-4 border-t-4 border-[#7cb518] opacity-50" />
            <div className="absolute bottom-4 left-4 w-8 h-8 border-l-4 border-b-4 border-[#7cb518] opacity-50" />
            <div className="absolute bottom-4 right-4 w-8 h-8 border-r-4 border-b-4 border-[#7cb518] opacity-50" />
        </div>
    );
}
