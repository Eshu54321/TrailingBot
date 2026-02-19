"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function AmbassadorPlan() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(".ambassador-content",
                { y: 50, opacity: 0 },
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

            gsap.fromTo(".ambassador-image",
                { x: 50, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 1,
                    delay: 0.2,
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
        <section id="ambassador-plan" ref={containerRef} className="py-24 bg-white relative overflow-hidden">
            <div className="container grid lg:grid-cols-2 gap-16 items-center">
                {/* Content Side */}
                <div className="space-y-8 order-2 lg:order-1">
                    <div className="space-y-6 ambassador-content">
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight">
                            Trailing Bot's <span className="text-blue-600">Ambassador Plan</span>
                        </h2>
                        <p className="text-lg text-slate-600 leading-relaxed">
                            We believe in rewarding our community for helping us grow. That's why we have a 6-level ambassador program that lets you earn additional income by introducing others to Trailing Bot ambassador programmes.
                        </p>
                    </div>

                    <div className="ambassador-content">
                        <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20">
                            Learn More <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                    </div>
                </div>

                {/* Visual Side */}
                <div className="relative ambassador-image order-1 lg:order-2">
                    <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-slate-100">
                        <Image
                            src="/ambassador-plan.webp"
                            alt="Trailing Bot Ambassador Plan"
                            width={600}
                            height={400}
                            className="w-full h-auto object-cover"
                        />
                    </div>
                    {/* Decorative Elements */}
                    <div className="absolute -z-10 top-10 -right-10 w-full h-full bg-blue-50 rounded-2xl"></div>
                    <div className="absolute -z-10 -bottom-6 -left-6 w-32 h-32 bg-emerald-50 rounded-full blur-2xl"></div>
                </div>
            </div>
        </section>
    );
}
