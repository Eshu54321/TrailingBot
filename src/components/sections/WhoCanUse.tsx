"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { User, TrendingUp, BarChart4 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const levels = [
    {
        title: "Beginner",
        description: "Learning the ropes? Start with pre-configured strategies and let our AI handle the complexity while you learn.",
        icon: <User className="h-10 w-10 text-emerald-500" />,
        color: "bg-emerald-50 border-emerald-100"
    },
    {
        title: "Intermediate",
        description: "Refining your strategy? Customize parameters and backtest with historical data to find your edge.",
        icon: <TrendingUp className="h-10 w-10 text-blue-500" />,
        color: "bg-blue-50 border-blue-100"
    },
    {
        title: "Professional",
        description: "Seeking performance and precision? Execute complex algorithms with millisecond latency and institutional-grade tools.",
        icon: <BarChart4 className="h-10 w-10 text-purple-500" />,
        color: "bg-purple-50 border-purple-100"
    }
];

export default function WhoCanUse() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(".who-card",
                {
                    y: 50,
                    opacity: 0
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.2,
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
        <section id="who-can-use" ref={containerRef} className="py-24 bg-white relative overflow-hidden">
            <div className="container">
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-6">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900">
                        Who Can Use?
                    </h2>
                    <p className="text-xl font-medium text-blue-600">
                        Built For Forex Trader Of Any Level
                    </p>
                    <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
                        Built for forex traders of all levels — whether you're a beginner learning the ropes, an intermediate refining your strategy, or a professional seeking performance and precision.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {levels.map((level, index) => (
                        <div
                            key={index}
                            className={`who-card p-8 rounded-2xl border ${level.color} hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}
                        >
                            <div className="mb-6 bg-white w-16 h-16 rounded-xl flex items-center justify-center shadow-sm border border-slate-100">
                                {level.icon}
                            </div>
                            <h3 className="text-2xl font-bold mb-4 text-slate-900">{level.title}</h3>
                            <p className="text-slate-600 leading-relaxed">
                                {level.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
