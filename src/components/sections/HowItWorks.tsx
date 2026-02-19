"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Zap, BarChart2, Cpu, Target, ShieldCheck, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

gsap.registerPlugin(ScrollTrigger);

const features = [
    {
        icon: <Zap className="h-6 w-6 text-yellow-500" />,
        title: "Lightning Fast Analysis",
        description: "AI processes massive market data in seconds, spotting patterns humans miss."
    },
    {
        icon: <BarChart2 className="h-6 w-6 text-blue-500" />,
        title: "Testing & Optimization",
        description: "Advanced analytics enhance backtesting accuracy for optimized strategies."
    },
    {
        icon: <Cpu className="h-6 w-6 text-purple-500" />,
        title: "Automated Trading",
        description: "Seamless execution of long and short positions on MetaTrader 5."
    },
    {
        icon: <Target className="h-6 w-6 text-red-500" />,
        title: "Accurate Predictions",
        description: "Real-time data analysis delivers precise forecasts for smarter decisions."
    },
    {
        icon: <ShieldCheck className="h-6 w-6 text-emerald-500" />,
        title: "Risk Management",
        description: "Sophisticated protection layers keep strategies optimized for risk-adjusted returns."
    },
    {
        icon: <Clock className="h-6 w-6 text-orange-500" />,
        title: "24/5 Operation",
        description: "Algorithms work tirelessly throughout the trading week seeking profit."
    }
];

export default function HowItWorks() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(".feature-block",
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.6,
                    stagger: 0.1,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 80%",
                    }
                }
            );
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="how-it-works" ref={containerRef} className="py-24 bg-gray-50 relative overflow-hidden">
            <div className="container">
                <div className="flex flex-col lg:flex-row gap-16">

                    {/* Left Column - Sticky Content */}
                    <div className="lg:w-1/3 lg:sticky lg:top-32 h-fit space-y-8 z-10">
                        <div>
                            <span className="text-blue-600 font-semibold tracking-wide uppercase text-sm">How it Works</span>
                            <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-6 text-gray-900 leading-tight">
                                Intelligent <br /><span className="text-blue-600">Forex Trading</span>
                            </h2>
                            <p className="text-lg text-gray-600 leading-relaxed">
                                Trailing Bot uses intelligent algorithms to automatically track market trends, adjust positions, and maximize profits while minimizing risk — all in real-time.
                            </p>
                        </div>

                        <a href="https://crm.trailingbot.com/registration" className="inline-block">
                            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg rounded-full shadow-lg shadow-blue-500/20 group">
                                Start Trading Now
                                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </a>
                    </div>

                    {/* Right Column - Feature Grid */}
                    <div className="lg:w-2/3">
                        <div className="grid md:grid-cols-2 gap-6">
                            {features.map((feature, index) => (
                                <div key={index} className="feature-block p-6 rounded-2xl bg-white border border-gray-100 hover:border-blue-100 hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 group">
                                    <div className="flex items-start gap-4">
                                        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center group-hover:bg-blue-50 group-hover:scale-110 transition-all duration-300">
                                            {feature.icon}
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold mb-2 text-gray-900 group-hover:text-blue-600 transition-colors">
                                                {feature.title}
                                            </h3>
                                            <p className="text-sm text-gray-500 leading-relaxed group-hover:text-gray-600">
                                                {feature.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
