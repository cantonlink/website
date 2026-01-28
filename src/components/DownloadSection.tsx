'use client';

import { motion } from 'framer-motion';
import { Chrome, Smartphone, Apple } from 'lucide-react';

export default function DownloadSection() {
    return (
        <section id="download" className="py-24 bg-gradient-to-b from-[#051229] to-[#020617] relative border-t border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        Install CantonLink Wallet
                    </h2>
                    <p className="text-gray-400 max-w-xl mx-auto">
                        Available on your favorite browser and mobile devices. Connect to the Canton Network anywhere.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                    {/* Chrome Extension */}
                    <motion.div
                        whileHover={{ y: -5 }}
                        className="p-8 rounded-2xl flex flex-col items-center text-center border-t-4 border-t-blue-500 border border-white/5"
                    >
                        <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center mb-6">
                            <Chrome className="w-10 h-10 text-blue-500" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">Chrome</h3>
                        <p className="text-gray-400 mb-8 text-sm">Rich features for desktop power users.</p>
                        <button className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors shadow-lg shadow-blue-500/20">
                            Install for Chrome
                        </button>
                    </motion.div>

                    {/* iOS App */}
                    <motion.div
                        whileHover={{ y: -5 }}
                        className="p-8 rounded-2xl flex flex-col items-center text-center border-t-4 border-t-gray-100 border border-white/5"
                    >
                        <div className="w-20 h-20 bg-gray-100/10 rounded-full flex items-center justify-center mb-6">
                            <Apple className="w-10 h-10 text-gray-100" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">iOS</h3>
                        <p className="text-gray-400 mb-8 text-sm">Secure mobile access on iOS.</p>
                        <button className="w-full py-3 rounded-lg bg-white text-black hover:bg-gray-200 font-medium transition-colors shadow-lg">
                            Download on App Store
                        </button>
                    </motion.div>

                    {/* Android App */}
                    <motion.div
                        whileHover={{ y: -5 }}
                        className="p-8 rounded-2xl flex flex-col items-center text-center border-t-4 border-t-emerald-500 border border-white/5"
                    >
                        <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mb-6">
                            <Smartphone className="w-10 h-10 text-emerald-500" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">Android</h3>
                        <p className="text-gray-400 mb-8 text-sm">Manage assets on the go.</p>
                        <button className="w-full py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium transition-colors shadow-lg shadow-emerald-500/20">
                            Get it on Google Play
                        </button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
