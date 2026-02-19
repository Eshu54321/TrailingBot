"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
    { value: 50, suffix: "M+", label: "Trading Volume" },
    { value: 12, suffix: "K+", label: "Active Users" },
    { value: 24, suffix: "/7", label: "Support" },
];

export default function Stats() {
    const containerRef = useRef<HTMLDivElement>(null);
    const numbersRef = useRef<(HTMLSpanElement | null)[]>([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Fade in and slide up for container items
            gsap.from(".stat-item", {
                y: 40,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 80%",
                }
            });

            // Number counting animation
            numbersRef.current.forEach((el, index) => {
                if (!el) return;
                const finalValue = stats[index].value;

                gsap.fromTo(el,
                    { innerText: 0 },
                    {
                        innerText: finalValue,
                        duration: 2,
                        snap: { innerText: 1 },
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: containerRef.current,
                            start: "top 80%",
                        }
                    }
                );
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="py-20 border-y border-gray-100 bg-gray-50/50">
            <div className="container">
                <div className="flex flex-wrap justify-center gap-12 md:gap-16">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center stat-item">
                            <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2 flex justify-center items-baseline">
                                <span ref={(el) => { numbersRef.current[index] = el; }}>
                                    {stat.value}
                                </span>
                                <span className="text-blue-600 text-2xl md:text-3xl ml-1">{stat.suffix}</span>
                            </div>
                            <div className="text-sm md:text-base text-gray-600 uppercase tracking-wider font-medium">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
