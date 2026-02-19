"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
    Zap,
    Shield,
    BarChart3,
    Smartphone,
    Globe,
    Cpu
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const features = [
    {
        icon: <Zap className="h-8 w-8 text-yellow-400" />,
        title: "Lightning Fast Execution",
        description: "Our infrastructure ensures trade execution in milliseconds, giving you the edge in volatile markets."
    },
    {
        icon: <Cpu className="h-8 w-8 text-blue-400" />,
        title: "Advanced AI Core",
        description: "Powered by neural networks that learn from market patterns and adapt to changing conditions instantly."
    },
    {
        icon: <Shield className="h-8 w-8 text-emerald-400" />,
        title: "Bank-Grade Security",
        description: "Your funds and data are protected by military-grade encryption and secure API key management."
    },
    {
        icon: <BarChart3 className="h-8 w-8 text-purple-400" />,
        title: "Deep Analytics",
        description: "Gain insights into your trading performance with comprehensive reports and real-time metrics."
    },
    {
        icon: <Smartphone className="h-8 w-8 text-pink-400" />,
        title: "Mobile Command Center",
        description: "Monitor and control your bots from anywhere with our fully responsive mobile dashboard."
    },
    {
        icon: <Globe className="h-8 w-8 text-cyan-400" />,
        title: "Global Market Access",
        description: "Trade on all major exchanges simultaneously with unified portfolio management."
    }
];

export default function Features() {
    const containerRef = useRef<HTMLDivElement>(null);

    // GSAP Removed to fix visibility issue
    // useEffect(() => {
    //     const ctx = gsap.context(() => {
    //         gsap.from(".feature-card", {
    //             y: 50,
    //             opacity: 0,
    //             duration: 0.6,
    //             stagger: 0.1,
    //             ease: "power2.out",
    //             scrollTrigger: {
    //                 trigger: containerRef.current,
    //                 start: "top 75%",
    //             }
    //         });
    //     }, containerRef);
    // 
    //     return () => ctx.revert();
    // }, []);

    return (
        <section id="features" ref={containerRef} className="py-24 relative">
            <div className="container">
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-4 relative z-20">
                    <h2 className="text-3xl md:text-5xl font-bold text-black">
                        Powering the Future of <span className="text-blue-600">Automated Trading</span>
                    </h2>
                    <p className="text-lg text-slate-700">
                        Built for both beginners and institutional traders, our platform combines ease of use with professional-grade tools.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="feature-card glass-card p-8 rounded-2xl group hover:-translate-y-2 transition-transform duration-300 bg-white border-gray-100 shadow-sm"
                        >
                            <div className="h-14 w-14 rounded-lg bg-gray-50 flex items-center justify-center mb-6 group-hover:bg-blue-50 transition-colors border border-gray-100">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                            <p className="text-gray-600 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
