"use client";

import { useState } from 'react';
import { ArrowRight, Sparkles, AlertCircle } from 'lucide-react';
import { isValidSolanaAddress } from '@/lib/solana/utils';

interface AddressInputProps {
    onConnect: (address: string) => void;
}

export function AddressInput({ onConnect }: AddressInputProps) {
    const [address, setAddress] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!address.trim()) return;

        // Validate Solana address
        if (!isValidSolanaAddress(address.trim())) {
            setError('Invalid Solana address format');
            return;
        }

        setError('');
        setIsProcessing(true);

        // Simulate Processing Delay + Animation
        setTimeout(() => {
            onConnect(address.trim());
        }, 2500);
    };

    return (
        <div className="flex min-h-screen flex-col items-center bg-[#020617] relative overflow-hidden selection:bg-purple-500/30">
            {/* Background Grid & Ambient Glow */}
            <div className="absolute inset-0 bg-grid-neon pointer-events-none opacity-40" />
            <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[100px] animate-pulse pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none" />

            {/* Main Content Wrapper - Pushes footer down */}
            <div className="z-10 w-full max-w-4xl px-4 flex-1 flex flex-col items-center justify-center gap-16 py-20">

                {/* HUGE Breathing Glowing Text */}
                <div className="text-center space-y-6">
                    <h1 className="text-7xl md:text-8xl lg:text-9xl font-black tracking-tight text-white animate-breathe leading-none">
                        Your Onchain Data
                    </h1>
                    <h2 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white animate-breathe leading-none">
                        Visualized
                    </h2>
                </div>

                {/* Input Container or Processing State */}
                {!isProcessing ? (
                    <div className="w-full max-w-md space-y-8 animate-in fade-in zoom-in duration-500">
                        <form onSubmit={handleSubmit} className="relative group">
                            {/* Glowing Border Container */}
                            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-500 rounded-xl opacity-50 blur group-hover:opacity-100 transition duration-500"></div>

                            <div className="relative flex items-center bg-[#0a0f29] rounded-xl p-1.5 ring-1 ring-white/10 z-20">
                                <input
                                    type="text"
                                    value={address}
                                    onChange={(e) => setAddress(e.target.value)}
                                    placeholder="Enter Solana Address..."
                                    className="flex-1 bg-transparent px-6 py-4 text-white text-base placeholder-indigo-400/50 focus:outline-none font-mono tracking-wide"
                                />
                                <button
                                    type="submit"
                                    className="bg-indigo-600 hover:bg-indigo-500 text-white p-3 rounded-lg transition-colors hover:shadow-[0_0_20px_rgba(79,70,229,0.5)]"
                                >
                                    <ArrowRight className="w-6 h-6" />
                                </button>
                            </div>
                        </form>

                        {/* Error Message */}
                        {error && (
                            <div className="flex items-center gap-2 text-red-400 text-sm bg-red-500/10 px-4 py-2 rounded-lg border border-red-500/20">
                                <AlertCircle className="w-4 h-4" />
                                <span>{error}</span>
                            </div>
                        )}

                        {/* Quick Select */}
                        <div className="flex justify-center gap-6 text-sm font-mono text-indigo-400/70">
                            <span className="opacity-50">Try:</span>
                            <button onClick={() => setAddress("CuieVDEDtLo7FypA9SbLM9saXFdb1dsshEkyErMqkRQq")} className="hover:text-cyan-400 transition-colors hover:underline decoration-cyan-500/50 underline-offset-4">Phantom</button>
                            <button onClick={() => setAddress("9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM")} className="hover:text-cyan-400 transition-colors hover:underline decoration-cyan-500/50 underline-offset-4">Solana</button>
                        </div>
                    </div>
                ) : (
                    // Processing State
                    <div className="w-full max-w-2xl text-center space-y-8 animate-in fade-in duration-700">
                        <div className="relative h-2 w-full bg-indigo-900/30 rounded-full overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400 to-transparent w-1/2 animate-wave-travel opacity-75 blur-sm" />
                        </div>
                        <div className="flex items-center justify-center gap-3 text-cyan-300 font-mono text-lg tracking-widest uppercase animate-pulse">
                            <Sparkles className="w-5 h-5 text-purple-400" />
                            <span>Extracting Onchain Data</span>
                            <Sparkles className="w-5 h-5 text-purple-400" />
                        </div>
                    </div>
                )}
            </div>

            {/* Footer - Static Position using margin-top auto */}
            <div className="w-full text-center py-6 text-indigo-500/30 text-xs font-mono tracking-[0.2em] uppercase z-10">
                System Online • v2.0 • SolEdge
            </div>
        </div>
    );
}
