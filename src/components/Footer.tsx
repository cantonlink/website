'use client';

import Link from 'next/link';
import { Github, Twitter } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-[#020617] border-t border-white/5 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                    <div>
                        <h4 className="text-white font-bold mb-4">Product</h4>
                        <ul className="space-y-2">
                            <li><Link href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Wallet</Link></li>
                            <li><Link href="https://www.cantonscan.com/" target="_blank" className="text-gray-500 hover:text-white text-sm transition-colors">Explorer</Link></li>
                            <li><Link href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Developer API</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-4">Support</h4>
                        <ul className="space-y-2">
                            <li><Link href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Help Center</Link></li>
                            <li><Link href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Community</Link></li>
                            <li><Link href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Status</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-4">Company</h4>
                        <ul className="space-y-2">
                            <li><Link href="#" className="text-gray-500 hover:text-white text-sm transition-colors">About</Link></li>
                            <li><Link href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Careers</Link></li>
                            <li><Link href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Blog</Link></li>
                        </ul>
                    </div>
                    <div className="col-span-2 md:col-span-1">
                        <h4 className="text-white font-bold mb-4">CantonLink</h4>
                        <p className="text-gray-500 text-sm mb-4">
                            Linking your digital assets to the future of finance on the Canton Network.
                        </p>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-600 text-sm">
                        © {new Date().getFullYear()} CantonLink. All rights reserved.
                    </p>
                    <div className="flex space-x-6 items-center">
                        <Link href="https://github.com/cantonlink" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors">
                            <Github className="w-5 h-5" />
                            <span className="sr-only">GitHub</span>
                        </Link>
                        <Link href="https://x.com/CantonLink" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors">
                            <Twitter className="w-5 h-5" />
                            <span className="sr-only">X (Twitter)</span>
                        </Link>
                        <div className="h-4 w-px bg-white/10 mx-2"></div>
                        <Link href="#" className="text-gray-600 hover:text-white text-sm transition-colors">Privacy Policy</Link>
                        <Link href="#" className="text-gray-600 hover:text-white text-sm transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
