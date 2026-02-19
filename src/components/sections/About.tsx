"use client";

import { useRef, Suspense, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, PerspectiveCamera, Float } from "@react-three/drei";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2 } from "lucide-react";
import RobotModel from "@/components/3d/RobotModel";
import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

function SpinningRobot({ containerRef }: { containerRef: React.RefObject<HTMLDivElement | null> }) {
    const robotRef = useRef<THREE.Group>(null);

    // GSAP Scroll Animation
    useEffect(() => {
        if (!robotRef.current || !containerRef.current) return;

        const mm = gsap.matchMedia();

        mm.add({
            isDesktop: "(min-width: 768px)",
            isMobile: "(max-width: 767px)",
        }, (context) => {
            const { isDesktop } = context.conditions as { isDesktop: boolean };

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1,
                }
            });

            if (isDesktop) {
                // Desktop State
                gsap.set(robotRef.current!.scale, { x: 1.3, y: 1.3, z: 1.3 });
                gsap.set(robotRef.current!.position, { y: -0.3 }); // Use GSAP for position to ensure consistency
            } else {
                // Mobile State (Optimized)
                gsap.set(robotRef.current!.scale, { x: 1.0, y: 1.0, z: 1.0 });
                gsap.set(robotRef.current!.position, { y: -0.2 });
            }

            gsap.set(robotRef.current!.rotation, { y: 0 });

            // Spin the robot as user scrolls
            tl.to(robotRef.current!.rotation, {
                y: 25,
                ease: "none",
            });
        });

        return () => mm.revert();
    }, []);

    return (
        <group ref={robotRef}>
            <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                {/* Position controlled by GSAP now */}
                <RobotModel />
            </Float>
        </group>
    );
}

export default function About() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".about-content", {
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 80%",
                }
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    const benefits = [
        "Advanced AI Algorithms",
        "Real-time Market Analysis",
        "Risk Management Protocols",
        "24/7 Automated Trading"
    ];

    return (
        <section id="about" ref={containerRef} className="py-12 md:py-24 bg-muted/30 relative overflow-hidden">
            {/* Background Gradient Blob */}
            <div className="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-blue-500/5 rounded-full blur-[60px] md:blur-[100px] -translate-y-1/2 translate-x-1/2" />

            <div className="container grid lg:grid-cols-2 gap-6 lg:gap-16 items-center">

                {/* Visual Side - 3D Robot (Appears First on Mobile) */}
                <div className="relative h-[240px] lg:h-[500px] w-full order-1 lg:order-2">
                    <Canvas dpr={[1, 2]} gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, outputColorSpace: THREE.SRGBColorSpace }}>
                        <Suspense fallback={null}>
                            <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={45} />

                            <SpinningRobot containerRef={containerRef} />

                            <ambientLight intensity={1.5} />
                            <directionalLight position={[5, 10, 5]} intensity={2} />
                            <Environment preset="studio" />
                        </Suspense>
                    </Canvas>
                </div>

                {/* Content Side */}
                <div className="space-y-6 lg:space-y-8 order-2 lg:order-1 text-center lg:text-left">
                    <div className="space-y-4 about-content">
                        <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-gray-900">
                            Revolutionizing Trading with <span className="text-blue-600">Artificial Intelligence</span>
                        </h2>
                        <p className="text-lg text-gray-600 leading-relaxed">
                            TrailingBot removes the emotional bias from trading. Our sophisticated AI models process millions of data points every second to identify profitable opportunities in the crypto market with executing speeds humans can't match.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4 about-content">
                        {benefits.map((benefit, index) => (
                            <div key={index} className="flex items-center space-x-3">
                                <CheckCircle2 className="text-emerald-500 h-5 w-5 flex-shrink-0" />
                                <span className="font-medium">{benefit}</span>
                            </div>
                        ))}
                    </div>

                    <div className="pt-4 about-content">
                        <div className="h-px w-full bg-gray-200"></div>
                        <div className="flex justify-between pt-6 px-4">
                            <div>
                                <p className="text-3xl font-bold text-gray-900">25+</p>
                                <p className="text-sm text-gray-500">Active Strategies</p>
                            </div>
                            <div>
                                <p className="text-3xl font-bold text-gray-900">0.05s</p>
                                <p className="text-sm text-gray-500">Execution Time</p>
                            </div>
                            <div>
                                <p className="text-3xl font-bold text-gray-900">24/7</p>
                                <p className="text-sm text-gray-500">Monitoring</p>
                            </div>
                        </div>
                    </div>
                </div>


            </div>
        </section>
    );
}
