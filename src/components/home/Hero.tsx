"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const icos = [
    {
        image: "/images/hero2.JPG",
        note: "Don't get stranded",
        note2: "while we're here to serve you.",
    },
    {
        image: "/images/hero1.JPG",
        note: "Give us your location",
        note2: "let us handle the rest.",
    },
];

const SLIDE_INTERVAL = 5000;

const trustItems = [
    { icon: "/icons/handshake.PNG", label: "Trusted service", className: "" },
    { icon: "/icons/stopwatch.PNG", label: "Swift assistance when needed", className: "" },
    { icon: "/icons/truck.PNG", label: "Towing solutions", className: "col-span-2 sm:col-span-1" },
];

export default function Hero() {
    const [active, setActive] = useState(0);

    // Loop through the images automatically
    useEffect(() => {
        const timer = setInterval(() => {
            setActive((prev) => (prev + 1) % icos.length);
        }, SLIDE_INTERVAL);
        return () => clearInterval(timer);
    }, [active]); // resets the timer when a dot is clicked

    return (
        // --nav-h = navbar height (set it in globals.css, default 72px)
        <section className="relative isolate flex min-h-[calc(100svh-var(--nav-h,72px))] items-center overflow-hidden bg-black text-white">
            {/* Background decoration */}
            <div className="absolute -right-32 top-10 -z-10 h-80 w-80 rounded-full bg-gold/10 blur-[100px]" />
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(201,162,39,0.12),transparent_70%)]" />

            <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 py-10 lg:grid-cols-2 lg:gap-12 lg:px-8">
                {/* Hero content */}
                <div>
                    <div className="mb-6 inline-flex items-center gap-2 border border-gold/30 bg-gold/10 px-4 py-2">
                        <span className="h-2 w-2 rounded-full bg-gold" />
                        <span className="text-xs font-serif font-semibold tracking-[0.35em] text-gold">
                            PROFESSIONAL TOWING SERVICES
                        </span>
                    </div>

                    <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                        Reliable Towing.
                        <span className="block font-serif text-3xl tracking-tighter text-gold">
                            Wherever You Need Us.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-xl text-start text-sm font-extralight tracking-[0.06em] font-mono text-gray-400">
                        When the unexpected happens on the road, count on Tajplus
                        for professional towing assistance. <br /> Reliable service,
                        straightforward pricing and a commitment to getting
                        you moving.
                    </p>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <button
                            className="flex items-center justify-center gap-3 bg-gold px-7 py-4 font-serif font-bold text-black transition hover:bg-white"
                        >
                            24/7 Towing Services
                            <Image src="/icons/247.png" alt="" width={24} height={24} />
                        </button>

                        <button
                            className="flex items-center justify-center gap-3 border border-white/20 px-7 py-4 font-serif font-semibold transition hover:border-gold hover:text-gold"
                        >
                            <Image src="/icons/fax.png" alt="" width={24} height={24} />
                           (437)-315-0473

                        </button>
                    </div>

                    {/* Trust indicators */}
                    <div className="mt-4 grid grid-cols-4 pl-8 sm:pl-0 gap-4 font-mono border-t border-white/10 pt-6 sm:grid-cols-3">
                        {trustItems.map((item) => (
                            <div key={item.label} className={`flex items-center gap-2 ${item.className}`}>
                                <Image
                                    src={item.icon}
                                    alt=""
                                    width={20}
                                    height={20}
                                    className="shrink-0"
                                />
                                <span className="text-xs font-medium text-gray-300">
                                    {item.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Visual placeholder (image slider) */}
                <div className="relative h-80 overflow-hidden border border-white/10 bg-linear-to-br from-neutral-800 via-neutral-900 to-black sm:h-105 lg:h-[min(34rem,calc(100svh-var(--nav-h,72px)-5rem))]">
                    {icos.map((item, i) => (
                        <div
                            key={item.image}
                            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                                i === active ? "opacity-100" : "opacity-0"
                            }`}
                            aria-hidden={i !== active}
                        >
                            <Image
                                src={item.image}
                                alt="Tajplus professional towing truck"
                                fill
                                priority={i === 0}
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-cover object-center"
                            />

                            <div className="absolute bottom-5 left-5 border border-white/10 bg-black/70 px-4 py-3 backdrop-blur">
                                <p className="font-serif text-xs font-semibold tracking-[0.25em] text-gray-300">
                                    {item.note}
                                </p>
                                <p className="mt-1 font-mono text-sm font-bold text-gold">
                                    {item.note2}
                                </p>
                            </div>
                        </div>
                    ))}

                    {/* Slide indicators */}
                    <div className="absolute bottom-5 right-5 flex gap-2">
                        {icos.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setActive(i)}
                                aria-label={`Show slide ${i + 1}`}
                                className={`h-2 rounded-full transition-all ${
                                    i === active ? "w-6 bg-gold" : "w-2 bg-white/40 hover:bg-white/70"
                                }`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
