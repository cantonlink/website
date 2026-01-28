'use client';

import { motion } from 'framer-motion';
import { Chrome, Smartphone, Apple } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
                <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-[100px]" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                    {/* Left Column: Download Options */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className="order-2 md:order-1 flex flex-col gap-6"
                    >
                        <h3 className="text-2xl font-semibold text-white mb-2 hidden md:block">Get Started</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-1 gap-4">
                            {/* Chrome */}
                            <Link href="#" className="flex items-center gap-4 p-4  rounded-xl  border-white/5 hover:bg-white/10 transition-all group">
                                <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
                                    <Chrome size={24} />
                                </div>
                                <div className="text-left">
                                    <div className="text-white font-medium">Download for Chrome</div>
                                    <div className="text-xs text-gray-400">Desktop Extension</div>
                                </div>
                            </Link>

                            {/* iOS */}
                            <Link href="#" className="flex items-center gap-4 p-4  rounded-xl  border-white/5 hover:bg-white/10 transition-all group">
                                <div className="w-12 h-12 rounded-full bg-gray-100/10 flex items-center justify-center text-gray-100 group-hover:scale-110 transition-transform">
                                    <Apple size={24} />
                                </div>
                                <div className="text-left">
                                    <div className="text-white font-medium">Download for iOS</div>
                                    <div className="text-xs text-gray-400">iPhone & iPad</div>
                                </div>
                            </Link>

                            {/* Android */}
                            <Link href="#" className="flex items-center gap-4 p-4  rounded-xl  border-white/5 hover:bg-white/10 transition-all group">
                                <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform">
                                    <Smartphone size={24} />
                                </div>
                                <div className="text-left">
                                    <div className="text-white font-medium">Download for Android</div>
                                    <div className="text-xs text-gray-400">Google Play</div>
                                </div>
                            </Link>
                        </div>
                    </motion.div>

                    {/* Right Column: Theme Text */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="order-1 md:order-2 text-center md:text-left"
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-accent text-sm font-medium mb-6 backdrop-blur-sm">
                            The Canton Network Gateway
                        </span>
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400 mb-6 drop-shadow-sm leading-tight">
                            Link Your Assets, <br />
                            <span className="text-primary">Sync Your Future.</span>
                        </h1>
                        <p className="mt-4 text-xl text-gray-400 mb-10 leading-relaxed">
                            The unified interaction gateway for the Canton Network. Experience enterprise-grade security with the ease of a modern wallet.
                        </p>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
