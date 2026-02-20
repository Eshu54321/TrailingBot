"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";

export default function Preloader() {
    const [isLoading, setIsLoading] = useState(true);
    const containerRef = useRef<HTMLDivElement>(null);
    const logoRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Entrance Animation
        const ctx = gsap.context(() => {
            gsap.fromTo(logoRef.current,
                { scale: 0.8, opacity: 0 },
                { scale: 1, opacity: 1, duration: 1, ease: "power2.out" }
            );

            // Pulse Animation loop
            gsap.to(logoRef.current, {
                scale: 1.05,
                duration: 0.8,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: 1
            });
        }, containerRef);

        // Exit Animation
        const timer = setTimeout(() => {
            if (containerRef.current) {
                gsap.to(containerRef.current, {
                    opacity: 0,
                    duration: 0.5,
                    onComplete: () => setIsLoading(false)
                });
            }
        }, 2000); // Show for at least 2 seconds

        return () => {
            clearTimeout(timer);
            ctx.revert();
        };
    }, []);

    if (!isLoading) return null;

    return (
        <div ref={containerRef} className="fixed inset-0 z-[100] flex items-center justify-center bg-white">
            <div ref={logoRef} className="relative w-32 h-32 md:w-48 md:h-48">
                <Image
                    src="/icon.png"
                    alt="TrailingBot Loading"
                    fill
                    sizes="(max-width: 768px) 128px, 192px"
                    className="object-contain"
                    priority
                />
            </div>

            {/* Optional Loading Bar or Spinner if desired below logo */}
        </div>
    );
}
