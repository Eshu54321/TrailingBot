"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";

const plans = [
    {
        name: "Trailing Enhancer",
        price: "$1000",
        period: "Min Deposit",
        description: "Key Features",
        features: [
            "10% Drawdown limit",
            "Conservative growth 48-72% per annum",
            "Low-risk strategy for stability",
            "Unlimited trades",
            "Volatility-Based trailing stop",
            "Optimized for capital preservation",
            "Trade on MT5",
            "Free updates",
            "Withdrawal Limit: Max 20% per month"
        ],
        featured: false
    },
    {
        name: "Trailing Cautious",
        price: "$1000",
        period: "Min Deposit",
        description: "Key Features",
        features: [
            "10% Drawdown limit",
            "Conservative growth 48-72% per annum",
            "Low-risk strategy for stability",
            "Unlimited trades",
            "Volatility-Based trailing stop",
            "Optimized for capital preservation",
            "Trade on MT5",
            "Free updates",
            "50% Loss Sharing",
            "Withdrawal Limit: Max 20% per month"
        ],
        featured: true
    }
];

export default function Pricing() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const mm = gsap.matchMedia();
            const cards = gsap.utils.toArray(".pricing-card");

            mm.add("(min-width: 768px)", () => {
                // Desktop: Stacking Card Animation

                // Initial state: All cards except the first are pushed down
                gsap.set(cards.slice(1), { yPercent: 100, opacity: 0 });

                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: triggerRef.current,
                        pin: true,
                        scrub: true,
                        start: "top top",
                        end: "+=1200",
                        snap: {
                            snapTo: 1 / (cards.length - 1),
                            duration: 0.1,
                            ease: "power1.inOut"
                        }
                    }
                });

                // Animate each subsequent card sliding up
                cards.slice(1).forEach((card, i) => {
                    const targetCard = card as HTMLElement;
                    const prevCard = cards[i] as HTMLElement;

                    gsap.set(targetCard, { willChange: "transform, opacity" });
                    gsap.set(prevCard, { willChange: "transform, opacity" });

                    tl.to(targetCard, {
                        yPercent: 0,
                        opacity: 1,
                        duration: 1,
                        ease: "none"
                    });

                    // Fade out previous card
                    tl.to(prevCard, {
                        scale: 0.95,
                        opacity: 0,
                        duration: 1,
                    }, "<");
                });
            });

            mm.add("(max-width: 767px)", () => {
                // Mobile: Simple Fade In on Scroll
                cards.forEach((card) => {
                    gsap.fromTo(card as HTMLElement,
                        { opacity: 0, y: 50 },
                        {
                            opacity: 1,
                            y: 0,
                            duration: 0.6,
                            ease: "power2.out",
                            scrollTrigger: {
                                trigger: card as HTMLElement,
                                start: "top 85%"
                            }
                        }
                    );
                });
            });

        }, triggerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="pricing" className="bg-gray-50/50 relative py-12 md:py-0">
            {/* Trigger Container */}
            <div ref={triggerRef} className="relative">

                {/* Pinned Content Wrapper (Desktop Only) / Normal Container (Mobile) */}
                <div ref={sectionRef} className="min-h-screen md:h-screen flex flex-col justify-center items-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gray-50 -skew-y-3 z-[-1] transform origin-left"></div>

                    <div className="container relative z-20 h-full flex flex-col items-center justify-center">
                        <div className="text-center mb-8 md:mb-12 space-y-4 flex-shrink-0 pt-0 md:pt-0">
                            <h2 className="text-3xl md:text-5xl font-bold text-black">Simple, Transparent <span className="text-blue-600">Pricing</span></h2>
                            <p className="text-slate-700 text-lg">Choose the plan that fits your trading volume and goals.</p>
                        </div>

                        {/* Cards Container - Stacked (Desktop) / Grid (Mobile) */}
                        <div className="relative w-full max-w-lg md:h-[600px] h-auto flex flex-col md:block items-center gap-6 md:gap-0 pb-12 md:pb-0">
                            {plans.map((plan, index) => (
                                <div
                                    key={index}
                                    className={`pricing-card relative md:absolute top-0 left-0 w-full md:h-full h-auto p-6 md:p-8 rounded-2xl border transition-all duration-300 flex flex-col
                                ${plan.featured
                                            ? 'bg-gray-900 border-gray-900 shadow-2xl shadow-blue-900/20 z-10 text-white'
                                            : 'bg-white border-gray-200 shadow-xl shadow-gray-200/50'
                                        }
                            `}
                                    style={{ zIndex: index + 1 }}
                                >
                                    {plan.featured && (
                                        <div className="w-max mx-auto mb-6 bg-gradient-to-r from-blue-600 to-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                                            MOST POPULAR
                                        </div>
                                    )}

                                    <div className="mb-4 text-center">
                                        <h3 className={`text-2xl font-bold mb-2 ${plan.featured ? 'text-white' : 'text-gray-900'}`}>{plan.name}</h3>
                                        <div className="flex flex-col items-center justify-center mb-2">
                                            <span className={`text-4xl md:text-5xl font-bold ${plan.featured ? 'text-white' : 'text-gray-900'}`}>{plan.price}</span>
                                            <span className={`text-sm mt-1 uppercase tracking-wide font-semibold ${plan.featured ? 'text-blue-200' : 'text-blue-600'}`}>{plan.period}</span>
                                        </div>
                                        <p className={`font-medium ${plan.featured ? 'text-gray-300' : 'text-gray-600'}`}>{plan.description}</p>
                                    </div>

                                    <div className="flex-grow md:overflow-y-auto custom-scrollbar mb-6 pr-0 md:pr-2">
                                        <ul className="space-y-3">
                                            {plan.features.map((feature, i) => (
                                                <li key={i} className="flex items-center gap-3">
                                                    <div className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${plan.featured ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>
                                                        <Check className="w-3 h-3" />
                                                    </div>
                                                    <span className={`text-sm ${plan.featured ? 'text-gray-200' : 'text-gray-700'}`}>{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <a href="https://crm.trailingbot.com/registration" className="w-full mt-auto block">
                                        <Button
                                            className={`w-full py-4 text-lg ${plan.featured ? 'bg-gradient-to-r from-blue-600 to-emerald-600 hover:opacity-90 text-white shadow-lg shadow-blue-900/20 border-none' : 'bg-gray-900 text-white hover:bg-gray-800'}`}
                                            variant={plan.featured ? 'primary' : 'outline'}
                                        >
                                            Get Started
                                        </Button>
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
