"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Star } from "lucide-react";

const testimonials = [
    {
        name: "Rajesh Kumar",
        role: "Forex Trader (India)",
        content: "I've tried many bots, but TrailingBot's accuracy on XAUUSD is unmatched. It handles volatility perfectly.",
        rating: 5
    },
    {
        name: "Sarah Jenkins",
        role: "Pro Trader (USA)",
        content: "The risk management features are institutional grade. I can sleep soundly knowing my drawdown is capped.",
        rating: 5
    },
    {
        name: "Rahim Ahmed",
        role: "Crypto Investor (Bangladesh)",
        content: "Excellent automation. It catches moves I would definitely miss manually. Highly recommended for busy professionals.",
        rating: 5
    },
    {
        name: "Bikash Gurung",
        role: "Algo Trader (Nepal)",
        content: "Setup was instant. The MT5 integration is seamless, and the monthly returns have been consistent.",
        rating: 5
    },
    {
        name: "Priya Sharma",
        role: "Financial Analyst (India)",
        content: "Finally, a bot that doesn't just martingale blindly. The strategy is smart and adapts to market conditions.",
        rating: 5
    },
    {
        name: "Michael Chen",
        role: "Day Trader (Singapore)",
        content: "I started with the Cautious plan and moved to Enhancer. The results speak for themselves. Great support team too.",
        rating: 5
    },
    {
        name: "Sudipta Ghosh",
        role: "Portfolio Manager (India)",
        content: "Managing multiple accounts used to be a headache. TrailingBot made it effortless.",
        rating: 5
    },
    {
        name: "Sita Rai",
        role: "Forex Enthusiast (Nepal)",
        content: "Best investment I've made this year. The dashboard is clear, and the profits are real.",
        rating: 5
    }
];

export default function Testimonials() {
    const scrollerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Clone elements for seamless loop
        const scroller = scrollerRef.current;
        if (scroller) {
            // Simple animated loop via CSS or GSAP
            // Let's use GSAP for a smooth infinite scroll
            const inner = scroller.querySelector('.scroller-inner');
            if (inner) {
                const content = inner.innerHTML;
                inner.innerHTML += content; // Duplicate for smooth loop

                gsap.to(inner, {
                    x: "-50%",
                    duration: 20,
                    ease: "none",
                    repeat: -1
                });
            }
        }
    }, []);

    return (
        <section className="py-24 overflow-hidden relative">
            <div className="container mb-16 text-center">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900">Trusted by <span className="text-emerald-600">Traders</span></h2>
                <p className="text-slate-600">Join thousands of users who have automated their financial future.</p>
            </div>

            <div ref={scrollerRef} className="relative w-full max-w-[100vw] overflow-hidden mask-gradient">
                <div className="scroller-inner flex gap-8 w-max px-4">
                    {testimonials.map((t, i) => (
                        <div key={i} className="w-[300px] md:w-[400px] glass-card p-6 rounded-2xl flex-shrink-0 bg-white border-slate-100">
                            <div className="flex gap-1 mb-4">
                                {[...Array(t.rating)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 text-emerald-500 fill-emerald-500" />
                                ))}
                            </div>
                            <p className="text-slate-600 text-lg mb-6 leading-relaxed">"{t.content}"</p>
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                                    {t.name.charAt(0)}
                                </div>
                                <div>
                                    <div className="font-bold text-slate-900">{t.name}</div>
                                    <div className="text-xs text-slate-500">{t.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Gradient masks */}
            <div className="absolute top-0 bottom-0 left-0 w-12 md:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
            <div className="absolute top-0 bottom-0 right-0 w-12 md:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>
        </section>
    );
}
