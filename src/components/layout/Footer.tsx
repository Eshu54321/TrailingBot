import Link from "next/link";
import { Twitter, Facebook, Instagram } from "lucide-react";

export default function Footer() {
    return (
        <footer className="border-t border-slate-200 bg-slate-50 pt-16 pb-8">
            <div className="container">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

                    {/* Brand */}
                    <div className="space-y-4">
                        <Link href="/" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-emerald-600">
                            TrailingBot
                        </Link>
                        <p className="text-slate-600 leading-relaxed">
                            Automating the future of finance with AI-driven trading strategies that perform 24/7.
                        </p>
                        <div className="flex gap-4 pt-2">
                            <a href="https://www.facebook.com/trailingbot" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-100 hover:text-blue-600 transition-colors text-slate-500 shadow-sm">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="https://x.com/trailingbot" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-100 hover:text-blue-600 transition-colors text-slate-500 shadow-sm">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="https://www.instagram.com/trailing.bot" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-100 hover:text-pink-600 transition-colors text-slate-500 shadow-sm">
                                <Instagram className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="font-bold text-lg mb-6 text-slate-900">Platform</h4>
                        <ul className="space-y-3">
                            <li><Link href="#" className="text-slate-600 hover:text-blue-600 transition-colors">Features</Link></li>
                            <li><Link href="#" className="text-slate-600 hover:text-blue-600 transition-colors">Pricing</Link></li>
                            <li><Link href="#" className="text-slate-600 hover:text-blue-600 transition-colors">Integrations</Link></li>
                            <li><Link href="#" className="text-slate-600 hover:text-blue-600 transition-colors">Changelog</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-6 text-slate-900">Company</h4>
                        <ul className="space-y-3">
                            <li><Link href="#" className="text-slate-600 hover:text-blue-600 transition-colors">About Us</Link></li>
                            <li><Link href="#" className="text-slate-600 hover:text-blue-600 transition-colors">Careers</Link></li>
                            <li><Link href="#" className="text-slate-600 hover:text-blue-600 transition-colors">Blog</Link></li>
                            <li><Link href="#" className="text-slate-600 hover:text-blue-600 transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="font-bold text-lg mb-6 text-slate-900">Stay Updated</h4>
                        <p className="text-slate-600 mb-4">Get the latest trading insights and platform updates.</p>
                        <form className="space-y-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full bg-white border border-slate-200 rounded-lg px-4 py-2 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-sm"
                            />
                            <button className="w-full bg-slate-900 text-white font-bold py-2 rounded-lg hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/10">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-slate-200">
                    <p className="text-xs text-slate-400 text-center leading-relaxed">
                        <span className="font-bold">Disclaimer:</span> Trading in forex and metals carries significant risk, including the possibility of losing your invested capital. Only trade funds you can afford to lose, and consider seeking advice from a financial professional before making any investment decisions.
                    </p>
                </div>

                <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
                    <p>Copyright {new Date().getFullYear()} All Rights Reserved By Trailing Bot. Powered by Neolin Tech.</p>
                    <div className="flex gap-6">
                        <Link href="/privacy-policy" className="hover:text-slate-900 transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-slate-900 transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
