"use client";

import { useEffect, useRef, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, PerspectiveCamera, OrbitControls } from "@react-three/drei";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/Button";
import { TrendingUp, Users, Wallet } from "lucide-react";
import * as THREE from "three";
import RobotModel from "@/components/3d/RobotModel";

gsap.registerPlugin(ScrollTrigger);

function Rig() {
    const { camera, mouse } = useThree()
    const vec = new THREE.Vector3()

    return useFrame(() => {
        camera.position.lerp(vec.set(mouse.x * 0.5, mouse.y * 0.5, camera.position.z), 0.02)
        camera.lookAt(0, 0, 0)
    })
}

function Scene({ triggerRef }: { triggerRef: React.RefObject<HTMLDivElement | null> }) {
    const robotRef = useRef<THREE.Group>(null);
    const sceneRef = useRef<THREE.Group>(null);

    useEffect(() => {
        if (!robotRef.current || !triggerRef.current) return;

        const mm = gsap.matchMedia();

        mm.add({
            isDesktop: "(min-width: 768px)",
            isMobile: "(max-width: 767px)",
        }, (context) => {
            const { isDesktop, isMobile } = context.conditions as { isDesktop: boolean; isMobile: boolean };

            // Initial State & Animation
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: triggerRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: 1,
                }
            });

            if (isDesktop) {
                // Desktop Position (Right side)
                gsap.set(robotRef.current!.position, { x: 2.6, y: -0.5, z: 0 });
                gsap.set(robotRef.current!.scale, { x: 1.8, y: 1.8, z: 1.8 });
                gsap.set(robotRef.current!.rotation, { y: 0.5, x: 0 });

                tl.to(robotRef.current!.rotation, { y: -0.5, x: 0.1, ease: "power1.inOut" }, 0)
                    .to(robotRef.current!.position, { z: 2, x: 0.5, ease: "power1.inOut" }, 0);
            } else {
                // Mobile Position (Top Half - Higher and smaller)
                gsap.set(robotRef.current!.position, { x: 0, y: 1.5, z: 0 });
                gsap.set(robotRef.current!.scale, { x: 1.05, y: 1.05, z: 1.05 });
                gsap.set(robotRef.current!.rotation, { y: 0.5, x: 0 });

                tl.to(robotRef.current!.rotation, { y: -0.5, x: 0.1, ease: "power1.inOut" }, 0)
                    .to(robotRef.current!.position, { z: 0.5, y: 2.8, ease: "power1.inOut" }, 0);
            }
        });

        return () => mm.revert();
    }, []);

    return (
        <group ref={sceneRef}>
            <group ref={robotRef}>
                <RobotModel />
            </group>

            <ambientLight intensity={1.5} />
            <directionalLight position={[5, 10, 5]} intensity={2} color="#ffffff" castShadow />
            <pointLight position={[10, 10, 10]} intensity={1} color="#4f46e5" />
            <pointLight position={[-10, 10, -10]} intensity={1} color="#10b981" />
            <spotLight position={[0, 10, 0]} intensity={3} angle={0.5} penumbra={1} />

            {/* Environment for realistic reflections - Studio is better for light theme */}
            <Environment preset="studio" />

            {/* Subtle camera movement based on mouse */}
            <Rig />
        </group>
    );
}

export default function Hero3D() {
    const containerRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(contentRef.current, {
                y: 50,
                opacity: 0,
                duration: 1.5,
                ease: "power3.out",
                delay: 0.5
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative w-full min-h-[600px] overflow-hidden bg-white flex flex-col md:flex-row md:items-center pt-0 md:pt-20 pb-12">

            {/* Background 3D Scene */}
            <div className="absolute inset-0 z-0">
                <Canvas dpr={[1, 2]} gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, outputColorSpace: THREE.SRGBColorSpace }}>
                    <Suspense fallback={null}>
                        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={45} />
                        <Scene triggerRef={containerRef} />
                    </Suspense>
                </Canvas>
            </div>



            {/* Content */}
            <div className="container relative z-20 flex flex-col justify-start md:justify-center h-full w-full pt-4 md:pt-0 pb-12 pointer-events-none md:pointer-events-auto">
                {/* Mobile Spacer to push text down */}
                <div className="w-full h-[50vh] shrink-0 md:hidden" />

                <div ref={contentRef} className="max-w-2xl space-y-6 md:space-y-8 pointer-events-auto pt-4 md:pt-0">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-sm font-medium">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                        </span>
                        Next Generation Trading AI
                    </div>

                    <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 leading-[1.1]">
                        Your Path to Intelligent <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-600">
                            Automated Trading
                        </span>
                    </h1>

                    <p className="text-sm md:text-lg text-slate-600 max-w-lg leading-relaxed">
                        Unlock smarter, faster trading with AI-driven automation — built to optimize performance and simplify every move.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <a href="https://crm.trailingbot.com/registration" target="_blank" rel="noopener noreferrer">
                            <Button size="lg" className="text-lg px-8 py-6 bg-blue-600 hover:bg-blue-700 shadow-xl shadow-blue-500/20 border-none w-full sm:w-auto text-white">
                                Get Started
                            </Button>
                        </a>
                    </div>

                    <div className="pt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="bg-white/80 backdrop-blur-sm border border-slate-100 p-4 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-100 transition-all group">
                            <div className="flex items-center gap-2 mb-2 text-slate-500 text-xs font-semibold uppercase tracking-wider">
                                <TrendingUp className="w-4 h-4 text-emerald-500 group-hover:scale-110 transition-transform" />
                                Profit Sharing
                            </div>
                            <div className="text-3xl font-bold text-slate-900">50%</div>
                        </div>

                        <div className="bg-white/80 backdrop-blur-sm border border-slate-100 p-4 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-100 transition-all group">
                            <div className="flex items-center gap-2 mb-2 text-slate-500 text-xs font-semibold uppercase tracking-wider">
                                <Users className="w-4 h-4 text-blue-500 group-hover:scale-110 transition-transform" />
                                Referral Income
                            </div>
                            <div className="text-3xl font-bold text-slate-900">
                                <span className="text-lg text-slate-400 font-medium align-top mr-0.5">up to</span>
                                30%
                            </div>
                        </div>

                        <div className="bg-white/80 backdrop-blur-sm border border-slate-100 p-4 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-100 transition-all group">
                            <div className="flex items-center gap-2 mb-2 text-slate-500 text-xs font-semibold uppercase tracking-wider">
                                <Wallet className="w-4 h-4 text-purple-500 group-hover:scale-110 transition-transform" />
                                Commission
                            </div>
                            <div className="text-3xl font-bold text-slate-900">
                                <span className="text-lg text-slate-400 font-medium align-top mr-0.5">up to</span>
                                $8
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
