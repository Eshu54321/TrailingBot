"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/Button";
import { ArrowRight, TrendingUp } from "lucide-react";
import TradingChartBackground from "@/components/ui/TradingChartBackground";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Entrance Animation
            const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

            tl.from(".hero-text-element", {
                y: 100,
                opacity: 0,
                duration: 1,
                stagger: 0.15,
                delay: 0.5,
            })
                .from(".hero-buttons", {
                    y: 20,
                    opacity: 0,
                    duration: 0.8,
                }, "-=0.5")
                .from(imageRef.current, {
                    y: 100,
                    opacity: 0,
                    scale: 0.9,
                    duration: 1.2,
                }, "-=0.8");

            // Parallax & Scroll Effect
            gsap.to(textRef.current, {
                y: -100,
                opacity: 0,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: 1,
                },
            });

            gsap.to(imageRef.current, {
                y: 50,
                scale: 1.1,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: 1,
                },
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative flex items-center pt-24 pb-12 lg:pt-32 lg:pb-16 overflow-hidden">
            <TradingChartBackground />

            <div className="container grid lg:grid-cols-2 gap-12 items-center z-10">
                {/* Text Content */}
                <div ref={textRef} className="text-center lg:text-left">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 mb-4 hero-text-element">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        <span className="text-[10px] font-semibold text-blue-700 tracking-wide uppercase">AI-Powered Algorithms</span>
                    </div>

                    <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-3 leading-tight hero-text-element text-slate-900">
                        Your Path to <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-emerald-600 to-purple-600">
                            Intelligent Automated Trading
                        </span>
                    </h1>

                    <p className="text-sm md:text-base text-slate-600 mb-6 max-w-xl mx-auto lg:mx-0 hero-text-element leading-relaxed">
                        Unlock smarter, faster trading with AI-driven automation — built to optimize performance and simplify every move.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 hero-buttons text-sm md:text-base">
                        <a href="https://crm.trailingbot.com/registration" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                            <Button className="w-full bg-blue-600 hover:bg-blue-700 shadow-xl shadow-blue-500/20 transition-all hover:scale-105 text-white border-none">
                                Get Started <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </a>
                    </div>

                    <div className="mt-12 flex flex-wrap items-center justify-center lg:justify-start gap-8 text-slate-500 hero-buttons">
                        <div className="text-center lg:text-left">
                            <div className="text-2xl font-bold text-slate-900">50%</div>
                            <div className="text-sm font-medium">Profit Sharing</div>
                        </div>
                        <div className="hidden sm:block w-px h-10 bg-slate-200"></div>
                        <div className="text-center lg:text-left">
                            <div className="text-2xl font-bold text-slate-900">30%</div>
                            <div className="text-sm font-medium">Profit Referral Income Up To</div>
                        </div>
                        <div className="hidden sm:block w-px h-10 bg-slate-200"></div>
                        <div className="text-center lg:text-left">
                            <div className="text-2xl font-bold text-slate-900">8$</div>
                            <div className="text-sm font-medium">Commission Up To</div>
                        </div>
                    </div>
                </div>

                {/* Hero Visual / Mockup */}
                <div ref={imageRef} className="relative z-10 glass-card rounded-2xl p-4 md:p-6 border border-slate-200 shadow-2xl shadow-blue-900/5 backdrop-blur-xl animate-fade-in-up bg-white">
                    {/* Mockup UI Interface */}
                    <div className="relative aspect-[4/3] rounded-lg bg-slate-50 overflow-hidden border border-slate-200">
                        <div className="absolute inset-x-0 top-0 h-8 bg-white border-b border-slate-200 flex items-center px-4 gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-400"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                            <div className="w-3 h-3 rounded-full bg-green-400"></div>
                        </div>
                        <div className="p-6 mt-8 grid gap-4">
                            <div className="flex items-center justify-between">
                                <div className="space-y-1">
                                    <div className="h-4 w-32 bg-slate-200 rounded animate-pulse"></div>
                                    <div className="h-3 w-20 bg-slate-100 rounded"></div>
                                </div>
                                <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 text-xs font-mono font-bold">AI</div>
                            </div>
                            <div className="h-32 bg-gradient-to-b from-blue-50 to-white rounded-lg border border-blue-100 relative overflow-hidden">
                                <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-blue-50/50 clip-path-polygon"></div>
                                <div className="absolute bottom-4 right-4 flex gap-2">
                                    <span className="px-2 py-1 rounded bg-emerald-100 text-emerald-600 text-xs font-bold">+24.5%</span>
                                </div>
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                                <div className="h-20 bg-white rounded border border-slate-100"></div>
                                <div className="h-20 bg-white rounded border border-slate-100"></div>
                                <div className="h-20 bg-white rounded border border-slate-100"></div>
                            </div>
                        </div>
                    </div>

                    {/* Floating Badge */}
                    <div className="absolute -bottom-6 -left-6 bg-white px-4 py-3 rounded-xl flex items-center gap-3 animate-float delay-1000 shadow-xl shadow-slate-200 border border-slate-100">
                        <div className="h-10 w-10 rounded-full bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                            <TrendingUp className="text-white h-5 w-5" />
                        </div>
                        <div>
                            <div className="text-xs text-slate-500">Daily Profit</div>
                            <div className="text-sm font-bold text-slate-900">+$1,240.50</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
