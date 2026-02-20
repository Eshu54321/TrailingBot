"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronRight } from "lucide-react";
import { gsap } from "gsap";
import { Button } from "@/components/ui/Button";

const navLinks = [
    { name: "Features", href: "/#features" },
    { name: "How it Works", href: "/#how-it-works" },
    { name: "Performance", href: "/#performance" },
    { name: "Pricing", href: "/#pricing" },
    { name: "Contact Us", href: "/#contact" },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const mobileMenuRef = useRef<HTMLDivElement>(null);
    const mobileLinkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (isMobileMenuOpen) {
            gsap.to(mobileMenuRef.current, {
                height: "auto",
                opacity: 1,
                duration: 0.5,
                ease: "power3.out",
            });
            gsap.fromTo(
                mobileLinkRefs.current,
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.4, stagger: 0.1, delay: 0.2 }
            );
        } else {
            gsap.to(mobileMenuRef.current, {
                height: 0,
                opacity: 0,
                duration: 0.3,
                ease: "power3.in",
            });
        }
    }, [isMobileMenuOpen]);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white/95 backdrop-blur-md border-b border-slate-100 py-3 shadow-sm" : "bg-transparent py-5"
                }`}
        >
            <div className="container">
                <div className="flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="relative h-10 w-40">
                            <Image
                                src="/Horizontal logo.png"
                                alt="TrailingBot Logo"
                                fill
                                sizes="(max-width: 768px) 100vw, 160px"
                                className="object-contain"
                                priority
                            />
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>

                    <div className="hidden md:flex items-center space-x-4">
                        <a href="https://crm.trailingbot.com/" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors">
                            Log in
                        </a>
                        <a href="https://crm.trailingbot.com/registration" target="_blank" rel="noopener noreferrer">
                            <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/20 border-none">
                                Get Started
                            </Button>
                        </a>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden text-slate-700 p-2"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                <div
                    ref={mobileMenuRef}
                    className="md:hidden overflow-hidden h-0 opacity-0"
                >
                    <nav className="flex flex-col space-y-4 pt-4 pb-6 bg-white border-t border-slate-100 mt-2 rounded-b-xl px-2 shadow-xl">
                        {navLinks.map((link, i) => (
                            <Link
                                key={link.name}
                                ref={(el) => { if (el) mobileLinkRefs.current[i] = el; }}
                                href={link.href}
                                className="text-lg font-medium text-slate-600 hover:text-blue-600 transition-colors pl-2 border-l-2 border-transparent hover:border-blue-600 flex items-center justify-between group"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                <span>{link.name}</span>
                                <ChevronRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                            </Link>
                        ))}
                        <div className="pt-4 flex flex-col space-y-3">
                            <a href="https://crm.trailingbot.com/" target="_blank" rel="noopener noreferrer" className="text-center text-sm font-medium py-2 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-700" onClick={() => setIsMobileMenuOpen(false)}>
                                Log in
                            </a>
                            <a href="https://crm.trailingbot.com/registration" target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileMenuOpen(false)}>
                                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                                    Get Started
                                </Button>
                            </a>
                        </div>
                    </nav>
                </div>
            </div>
        </header>
    );
}
