'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import LoadingScreen from '@/components/LoadingScreen';

// Mock Data - Will be replaced by Supabase realtime
const MOCK_DATA = {
    status: {
        isOnline: true,
        mood: 'SCANNING',
        moodScore: 58,
        thought: 'Looking for snacks... I mean, targets~',
        balance: 0.847,
        totalPnl: 0.234,
        totalShots: 47,
        hits: 31,
        misses: 16,
        winRate: 65.9,
        walletAddress: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJoSKNz3'
    },
    targets: [
        { id: 1, symbol: '$PEPE', name: 'Pepe Coin', mc: 45000, status: 'watching', score: 3 },
        { id: 2, symbol: '$WIF', name: 'Dogwifhat', mc: 78000, status: 'locked', score: 5 },
        { id: 3, symbol: '$BONK', name: 'Bonk', mc: 23000, status: 'watching', score: 2 },
        { id: 4, symbol: '$POPCAT', name: 'Popcat', mc: 56000, status: 'watching', score: 4 },
        { id: 5, symbol: '$MEW', name: 'Cat in dogs world', mc: 34000, status: 'engaged', score: 4 },
        { id: 6, symbol: '$GIGA', name: 'GigaChad', mc: 89000, status: 'watching', score: 3 },
    ],
    recentShots: [
        { id: 1, type: 'engage', symbol: '$MEW', amount: 0.05, score: 82, time: '2m ago', pnl: null, tx: 'abc123' },
        { id: 2, type: 'eliminate', symbol: '$DOGE', amount: 0.08, score: null, time: '15m ago', pnl: 60, tx: 'def456' },
        { id: 3, type: 'eliminate', symbol: '$SHIB', amount: 0.03, score: null, time: '1h ago', pnl: -22, tx: 'ghi789' },
        { id: 4, type: 'engage', symbol: '$WIF', amount: 0.04, score: 78, time: '2h ago', pnl: null, tx: 'jkl012' },
        { id: 5, type: 'eliminate', symbol: '$FLOKI', amount: 0.06, score: null, time: '3h ago', pnl: 45, tx: 'mno345' },
    ],
    tokenCA: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJoSKNz3'
};

const MOOD_CONFIG: Record<string, {
    statusText: string;
    statusColor: string;
    thoughts: string[];
}> = {
    LOCKED_ON: {
        statusText: '★ LOCKED ON ★',
        statusColor: '#7fff00',
        thoughts: ["Found it~! ★", "Pew pew time! ♪", "This is THE ONE! ✧", "Hehe~ (｀・ω・´)"]
    },
    SCANNING: {
        statusText: '◎ SCANNING ◎',
        statusColor: '#ffd700',
        thoughts: ["Hmm hmm~ ♪", "Where are you...", "*wiggle wiggle*", "Searching~ ◉◉"]
    },
    MISSED: {
        statusText: '╥_╥ MISSED',
        statusColor: '#ff6b6b',
        thoughts: ["Uuu... (´;ω;`)", "Next time...", "*curls in tail*", "..."]
    }
};

// Pixel Heart Component
const PixelHeart = ({ filled }: { filled: boolean }) => (
    <svg viewBox="0 0 8 7" width={16} height={14} style={{ imageRendering: 'pixelated' }}>
        <rect x="1" y="0" width="2" height="1" fill={filled ? '#ff6b9d' : '#3a5a3a'} />
        <rect x="5" y="0" width="2" height="1" fill={filled ? '#ff6b9d' : '#3a5a3a'} />
        <rect x="0" y="1" width="4" height="1" fill={filled ? '#ff6b9d' : '#3a5a3a'} />
        <rect x="4" y="1" width="4" height="1" fill={filled ? '#ff6b9d' : '#3a5a3a'} />
        <rect x="0" y="2" width="8" height="1" fill={filled ? '#ff6b9d' : '#3a5a3a'} />
        <rect x="0" y="3" width="8" height="1" fill={filled ? '#ff6b9d' : '#3a5a3a'} />
        <rect x="1" y="4" width="6" height="1" fill={filled ? '#ff6b9d' : '#3a5a3a'} />
        <rect x="2" y="5" width="4" height="1" fill={filled ? '#ff6b9d' : '#3a5a3a'} />
        <rect x="3" y="6" width="2" height="1" fill={filled ? '#ff6b9d' : '#3a5a3a'} />
    </svg>
);

// Stat Card Component
const StatCard = ({ label, value, suffix = '', icon, highlight = false, delay = 0 }: {
    label: string;
    value: string | number;
    suffix?: string;
    icon: string;
    highlight?: boolean;
    delay?: number;
}) => (
    <div
        className={`${highlight ? 'pixel-box-gold' : 'pixel-box'} p-4 animate-slide-in`}
        style={{ animationDelay: `${delay}ms` }}
    >
        <div className="flex items-center gap-2 mb-2">
            <span className="text-lg">{icon}</span>
            <span className="text-[8px] text-[#8aaa7a] uppercase">{label}</span>
        </div>
        <div className={`text-lg ${highlight ? 'text-[#ffd700]' : 'text-white'}`}>
            {value}<span className="text-[10px] text-[#6a8a5a]">{suffix}</span>
        </div>
    </div>
);

// Target Card Component
const TargetCard = ({ target, index }: { target: typeof MOCK_DATA.targets[0]; index: number }) => {
    const statusConfig: Record<string, { color: string; text: string }> = {
        watching: { color: '#ffd700', text: 'WATCHING~' },
        locked: { color: '#7fff00', text: 'LOCKED!' },
        engaged: { color: '#ff6b9d', text: 'HOLDING♥' },
    };
    const config = statusConfig[target.status] || statusConfig.watching;

    return (
        <div
            className="pixel-box p-3 hover:scale-105 transition-transform cursor-pointer animate-slide-in"
            style={{ animationDelay: `${index * 80}ms` }}
        >
            <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] text-[#ffd700]">{target.symbol}</span>
                <div className="w-2 h-2" style={{ background: config.color }} />
            </div>
            <div className="text-[6px] text-[#6a8a5a] mb-2 truncate">{target.name}</div>
            <div className="text-[6px] text-[#5a7a4a] mb-2">MC: ${(target.mc / 1000).toFixed(0)}k</div>

            <div className="flex gap-1 mb-2">
                {[1, 2, 3, 4, 5].map(i => (
                    <PixelHeart key={i} filled={i <= target.score} />
                ))}
            </div>

            <div className="text-[6px]" style={{ color: config.color }}>{config.text}</div>
        </div>
    );
};

// Shot Row Component
const ShotRow = ({ shot, index }: { shot: typeof MOCK_DATA.recentShots[0]; index: number }) => {
    const isEngage = shot.type === 'engage';
    const isProfitable = shot.pnl && shot.pnl > 0;

    return (
        <div
            className="flex items-center justify-between p-3 border-b-4 border-[#2a3a24] hover:bg-[#2a4a2a]/50 transition-all animate-slide-in"
            style={{ animationDelay: `${index * 60}ms` }}
        >
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 pixel-box flex items-center justify-center text-[10px]">
                    {isEngage ? '→' : isProfitable ? '✓' : '✗'}
                </div>
                <div>
                    <div className="flex items-center gap-2">
                        <span className={`text-[8px] ${isEngage ? 'text-[#ffd700]' : isProfitable ? 'text-[#7fff00]' : 'text-[#ff6b6b]'}`}>
                            {isEngage ? 'PEW!' : isProfitable ? 'NICE~' : 'OOF...'}
                        </span>
                        <span className="text-[10px] text-white">{shot.symbol}</span>
                    </div>
                    <div className="text-[6px] text-[#5a7a4a]">{shot.time}</div>
                </div>
            </div>

            <div className="text-right">
                <div className="text-[8px] text-[#8aaa7a]">{shot.amount} SOL</div>
                {shot.score && <div className="text-[6px] text-[#ffd700]">Score: {shot.score}</div>}
                {shot.pnl !== null && (
                    <div className={`text-[8px] ${shot.pnl > 0 ? 'text-[#7fff00]' : 'text-[#ff6b6b]'}`}>
                        {shot.pnl > 0 ? '+' : ''}{shot.pnl}%
                    </div>
                )}
            </div>
        </div>
    );
};

// Copy Button Component
const CopyButton = ({ text, label = 'COPY~' }: { text: string; label?: string }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <button onClick={handleCopy} className={`pixel-button ${copied ? 'animate-wiggle' : ''}`}>
            {copied ? '✓ COPIED!' : label}
        </button>
    );
};

// Main Page Component
export default function CamoSniperPage() {
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('terminal');
    const [data] = useState(MOCK_DATA);
    const [currentThought, setCurrentThought] = useState(0);

    const mood = data.status.mood;
    const config = MOOD_CONFIG[mood] || MOOD_CONFIG.SCANNING;

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentThought(prev => (prev + 1) % config.thoughts.length);
        }, 4000);
        return () => clearInterval(interval);
    }, [mood, config.thoughts.length]);

    if (isLoading) {
        return <LoadingScreen onComplete={() => setIsLoading(false)} />;
    }

    return (
        <>
            <div className="scanlines" />

            <div className="min-h-screen p-4 md:p-8">
                {/* Dark overlay for readability */}
                <div className="fixed inset-0 bg-[#1a2a1a]/80 -z-10" />

                <div className="max-w-5xl mx-auto relative z-10">

                    {/* HEADER */}
                    <header className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 relative animate-bounce-slow">
                                <Image
                                    src="/logo.png"
                                    alt="CAMO"
                                    width={64}
                                    height={64}
                                    className="drop-shadow-[0_0_10px_rgba(124,181,24,0.5)]"
                                />
                            </div>
                            <div>
                                <h1 className="text-sm md:text-base text-[#7cb518]">
                                    CAMO SNIPER
                                </h1>
                                <p className="text-[8px] text-[#6a8a5a] mt-1">One shot. One kill~</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div
                                className="pixel-box px-3 py-2 flex items-center gap-2"
                                style={{ borderColor: config.statusColor }}
                            >
                                <div className="w-2 h-2 animate-pulse" style={{ background: config.statusColor }} />
                                <span className="text-[8px]" style={{ color: config.statusColor }}>{config.statusText}</span>
                            </div>

                            <a href="#" target="_blank" rel="noopener noreferrer" className="pixel-button">𝕏</a>
                        </div>
                    </header>

                    {/* TABS */}
                    <nav className="flex gap-1 mb-0">
                        <button
                            onClick={() => setActiveTab('terminal')}
                            className={`pixel-tab ${activeTab === 'terminal' ? 'active' : ''}`}
                        >
                            TERMINAL
                        </button>
                        <button
                            onClick={() => setActiveTab('token')}
                            className={`pixel-tab ${activeTab === 'token' ? 'active' : ''}`}
                        >
                            TOKEN
                        </button>
                    </nav>

                    {/* MAIN CONTENT */}
                    <main className="pixel-box-accent p-6 space-y-6">

                        {activeTab === 'terminal' && (
                            <>
                                {/* CAMO HERO */}
                                <section className="pixel-box p-6">
                                    <div className="flex flex-col lg:flex-row items-center gap-8">

                                        {/* Character */}
                                        <div className="animate-float">
                                            <Image
                                                src="/logo.png"
                                                alt="CAMO"
                                                width={200}
                                                height={200}
                                                className="drop-shadow-[0_0_30px_rgba(124,181,24,0.3)]"
                                            />
                                        </div>

                                        {/* Status */}
                                        <div className="flex-1 text-center lg:text-left">
                                            <div
                                                className="inline-block pixel-box px-4 py-2 mb-4"
                                                style={{ borderColor: config.statusColor }}
                                            >
                                                <span className="text-[10px]" style={{ color: config.statusColor }}>
                                                    {config.statusText}
                                                </span>
                                            </div>

                                            <p className="text-[10px] text-[#a8c898] mb-6 blink-cursor">
                                                &quot;{config.thoughts[currentThought]}&quot;
                                            </p>

                                            {/* Mood bar */}
                                            <div className="max-w-xs mx-auto lg:mx-0">
                                                <div className="flex justify-between text-[6px] text-[#6a8a5a] mb-1">
                                                    <span>MOOD</span>
                                                    <span>{data.status.moodScore}%</span>
                                                </div>
                                                <div className="h-4 bg-[#1a2a1a] border-4 border-[#3a5a2a]">
                                                    <div
                                                        className="h-full transition-all duration-500"
                                                        style={{
                                                            width: `${data.status.moodScore}%`,
                                                            background: config.statusColor,
                                                            boxShadow: `0 0 10px ${config.statusColor}`
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* STATS */}
                                <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                    <StatCard label="Balance" value={data.status.balance.toFixed(3)} suffix=" SOL" icon="💰" delay={0} />
                                    <StatCard label="Total PNL" value={(data.status.totalPnl >= 0 ? '+' : '') + data.status.totalPnl.toFixed(3)} suffix=" SOL" icon="📈" highlight={data.status.totalPnl > 0} delay={100} />
                                    <StatCard label="Shots" value={data.status.totalShots} icon="🎯" delay={200} />
                                    <StatCard label="Win Rate" value={data.status.winRate.toFixed(1)} suffix="%" icon="⭐" delay={300} />
                                </section>

                                {/* WALLET */}
                                <section className="pixel-box p-4">
                                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                                        <div>
                                            <div className="text-[6px] text-[#6a8a5a] mb-1">BOT WALLET</div>
                                            <code className="text-[8px] text-[#8aaa7a] break-all">{data.status.walletAddress}</code>
                                        </div>
                                        <CopyButton text={data.status.walletAddress} />
                                    </div>
                                </section>

                                {/* RECENT ACTIVITY */}
                                <section className="pixel-box overflow-hidden">
                                    <div className="flex items-center justify-between p-4 border-b-4 border-[#2a3a24]">
                                        <span className="text-[10px] text-[#8aaa7a]">RECENT ACTIVITY</span>
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-2 bg-[#7fff00] animate-pulse" />
                                            <span className="text-[6px] text-[#7fff00]">LIVE</span>
                                        </div>
                                    </div>
                                    <div className="max-h-64 overflow-y-auto">
                                        {data.recentShots.map((shot, i) => (
                                            <ShotRow key={shot.id} shot={shot} index={i} />
                                        ))}
                                    </div>
                                </section>

                                {/* TARGETS */}
                                <section className="pixel-box p-4">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-[10px] text-[#8aaa7a]">CURRENT TARGETS</span>
                                        <span className="text-[6px] text-[#6a8a5a]">{data.targets.length} watching~</span>
                                    </div>
                                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                        {data.targets.map((target, i) => (
                                            <TargetCard key={target.id} target={target} index={i} />
                                        ))}
                                    </div>
                                </section>
                            </>
                        )}

                        {activeTab === 'token' && (
                            <>
                                {/* TOKEN HERO */}
                                <section className="pixel-box-gold p-8 text-center">
                                    <h2 className="text-lg text-[#ffd700] mb-2">$CAMO</h2>
                                    <p className="text-[8px] text-[#a8a078]">The Cutest Sniper Token~</p>
                                    <div className="mt-4 animate-bounce-slow">
                                        <Image
                                            src="/logo.png"
                                            alt="CAMO"
                                            width={120}
                                            height={120}
                                            className="mx-auto drop-shadow-[0_0_20px_rgba(255,215,0,0.3)]"
                                        />
                                    </div>
                                </section>

                                {/* CA */}
                                <section className="pixel-box p-6 text-center">
                                    <div className="text-[8px] text-[#6a8a5a] mb-3">CONTRACT ADDRESS</div>
                                    <div className="pixel-box bg-[#1a2a1a] p-4 mb-4">
                                        <code className="text-[10px] text-[#ffd700] break-all">{data.tokenCA}</code>
                                    </div>
                                    <CopyButton text={data.tokenCA} label="COPY CA~" />
                                </section>

                                {/* LINKS */}
                                <section className="grid grid-cols-3 gap-4">
                                    {['DEXSCR', 'BIRDEYE', 'PUMP.FUN'].map((name) => (
                                        <a key={name} href="#" className="pixel-box p-4 text-center hover:scale-105 transition-transform">
                                            <div className="text-[8px] text-[#8aaa7a]">{name}</div>
                                        </a>
                                    ))}
                                </section>

                                {/* ABOUT */}
                                <section className="pixel-box p-6">
                                    <h3 className="text-[10px] text-[#8aaa7a] mb-4">ABOUT $CAMO</h3>
                                    <div className="space-y-3 text-[8px] text-[#6a8a5a] leading-relaxed">
                                        <p>Camo is the cutest sniper in Solana!</p>
                                        <p>Two big eyes watching... always watching... and when the moment is right~</p>
                                        <p className="text-[#ff6b9d]">*pew pew!*</p>
                                    </div>

                                    <div className="pixel-box-accent p-4 mt-4 text-center">
                                        <p className="text-[8px] text-[#7cb518]">&quot;The sniper grows the token. The token powers the sniper.&quot;</p>
                                        <p className="text-[6px] text-[#5a8a4a] mt-1">~A perfect symbiosis~</p>
                                    </div>
                                </section>

                                {/* WALLET */}
                                <section className="pixel-box p-4">
                                    <div className="text-[6px] text-[#6a8a5a] mb-2">BOT WALLET (TRANSPARENCY)</div>
                                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                                        <code className="text-[8px] text-[#6a8a5a] break-all">{data.status.walletAddress}</code>
                                        <div className="flex gap-2">
                                            <CopyButton text={data.status.walletAddress} label="COPY" />
                                            <a href="#" className="pixel-button">SOLSCAN</a>
                                        </div>
                                    </div>
                                </section>
                            </>
                        )}

                    </main>

                    {/* FOOTER */}
                    <footer className="mt-8 text-center py-6 border-t-4 border-[#2a3a24]">
                        <p className="text-[6px] text-[#4a6a4a] mb-2">Built with by snipers, for snipers~</p>
                        <div className="flex justify-center gap-4 text-[6px] text-[#5a7a4a]">
                            <a href="#" className="hover:text-[#7cb518]">Twitter</a>
                        </div>
                        <p className="text-[4px] text-[#3a5a3a] mt-3">© 2024 Camo Sniper</p>
                    </footer>

                </div>
            </div>
        </>
    );
}
