"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function TradingChartBackground() {
    const containerRef = useRef<HTMLDivElement>(null);
    const svgRef = useRef<SVGSVGElement>(null);

    useEffect(() => {
        if (!svgRef.current) return;

        const generateChart = () => {
            const width = window.innerWidth;
            const height = window.innerHeight;
            const steps = 20;
            const points = [];

            for (let i = 0; i <= steps; i++) {
                points.push({
                    x: (width / steps) * i,
                    y: height / 2 + (Math.random() - 0.5) * 200
                });
            }

            const pathData = points.reduce((acc, point, i) => {
                return i === 0 ? `M ${point.x} ${point.y}` : `${acc} L ${point.x} ${point.y}`;
            }, "");

            // Update path
            gsap.set(".chart-line", { attr: { d: pathData } });
        };

        const ctx = gsap.context(() => {
            // Initial Draw
            generateChart();

            // Animate Line Entrance
            gsap.fromTo(".chart-line",
                { strokeDasharray: 2000, strokeDashoffset: 2000 },
                {
                    strokeDashoffset: 0,
                    duration: 3,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top center",
                    }
                }
            );

            // Floating Particles
            const particles = document.querySelectorAll(".particle");
            particles.forEach((p) => {
                gsap.to(p, {
                    y: "random(-100, 100)",
                    x: "random(-50, 50)",
                    scale: "random(0.5, 1.5)",
                    opacity: "random(0.3, 0.8)",
                    duration: "random(3, 6)",
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut"
                });
            });

        }, containerRef);

        // Handle Resize
        const handleResize = () => {
            generateChart();
        };

        window.addEventListener("resize", handleResize);

        return () => {
            ctx.revert();
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    return (
        <div ref={containerRef} className="absolute inset-0 -z-10 overflow-hidden bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-100/50 via-background to-background dark:from-blue-900/20 dark:via-background dark:to-background">
            <div className="absolute inset-0 bg-grid-slate-200/[0.5] dark:bg-grid-white/[0.02] bg-[size:50px_50px]" />

            {/* Abstract Chart Line */}
            <svg ref={svgRef} className="absolute w-full h-full opacity-30">
                <defs>
                    <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#2563eb" stopOpacity="0" />
                        <stop offset="50%" stopColor="#10b981" />
                        <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                    </linearGradient>
                </defs>
                <path className="chart-line" stroke="url(#lineGradient)" strokeWidth="3" fill="none" />
            </svg>

            {/* Background Blobs */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] animate-pulse-slow particle" />
            <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-emerald-500/10 rounded-full blur-[80px] animate-pulse-slow delay-1000 particle" />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[120px] particle" />
        </div>
    );
}
