'use client';

import { motion } from 'framer-motion';
import { Terminal, Layers, ShieldCheck } from 'lucide-react';

const features = [
    {
        icon: Terminal,
        title: 'Transaction Interpreter',
        description: 'Transform complex Daml code into human-readable intent. Know exactly what you are signing, every time.',
        color: 'text-blue-400',
        bg: 'bg-blue-400/10'
    },
    {
        icon: Layers,
        title: 'Enterprise Batch Engine',
        description: 'Execute atomic batch operations for payroll, dividends, and complex settlements with enterprise-grade reliability.',
        color: 'text-emerald-400',
        bg: 'bg-emerald-400/10'
    },
    {
        icon: ShieldCheck,
        title: 'Non-Custodial Security',
        description: 'Your keys, your crypto. Fully non-custodial architecture using industry-standard BIP-39/44 mnemonic security.',
        color: 'text-purple-400',
        bg: 'bg-purple-400/10'
    }
];

export default function Features() {
    return (
        <section id="features" className="py-24 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Enterprise Power, <span className="text-gray-400">Consumer Ease</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Built for the demands of the Canton Network, designed for the human experience.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="glass p-8 rounded-2xl hover:bg-white/5 transition-colors border border-white/5 hover:border-white/10 group"
                        >
                            <div className={`w-14 h-14 rounded-xl ${feature.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                <feature.icon className={`w-7 h-7 ${feature.color}`} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                            <p className="text-gray-400 leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
