"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

const testimonials = [
    {
        quote: "OgeDecor transformed our Lagos apartment into a sanctuary. The blend of textures and cultural depth is unlike anything I've seen.",
        author: "Amara N.",
        role: "Private Client"
    },
    {
        quote: "Professional, visionary, and deeply connected to the African aesthetic. A masterpiece of design.",
        author: "Tunde O.",
        role: "CEO, TechFlow"
    },
    {
        quote: "The team understood my vision perfectly. It's not just design; it's storytelling through space.",
        author: "Sarah K.",
        role: "Art Collector"
    }
];

export default function Testimonials() {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <>
            {/* Testimonials */}
            <section className="py-24 bg-gradient-to-b from-background to-surface-muted">
                <div className="container mx-auto px-6 max-w-4xl text-center">
                    <div className="mb-12 flex justify-center">
                        <Quote size={48} className="text-gold/20" />
                    </div>

                    <div className="relative h-48 md:h-32">
                        {testimonials.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{
                                    opacity: index === current ? 1 : 0,
                                    y: index === current ? 0 : 20,
                                    pointerEvents: index === current ? "auto" : "none"
                                }}
                                transition={{ duration: 0.8 }}
                                className="absolute inset-0 flex flex-col items-center justify-center"
                            >
                                <p className="text-xl md:text-2xl font-serif italic text-foreground mb-6 leading-relaxed">"{item.quote}"</p>
                                <div>
                                    <p className="text-gold font-medium uppercase tracking-widest text-sm">{item.author}</p>
                                    <p className="text-muted text-xs mt-1">{item.role}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="flex justify-center gap-2 mt-8">
                        {testimonials.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setCurrent(idx)}
                                className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === current ? "bg-gold w-8" : "bg-foreground/20 hover:bg-foreground/40"}`}
                                aria-label={`Go to testimonial ${idx + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="relative isolate overflow-hidden bg-surface-muted pt-56 pb-6 sm:px-8 md:py-24">
                <Image
                    src="/christmas-hero/sectional.webp"
                    alt=""
                    fill
                    sizes="max(100vw, 704px)"
                    className="-z-10 max-h-80 object-cover object-[80%_center] md:max-h-none md:object-right"
                />
                <div className="container mx-auto px-4">
                    <div className="w-full max-w-lg bg-surface/95 px-6 py-8 text-center md:px-10 md:py-12 md:text-left">
                        <h2 className="mb-5 font-serif text-4xl text-foreground md:text-5xl">Ready to elevate your space?</h2>
                        <p className="mb-7 text-lg text-muted">
                            Let&apos;s create something extraordinary together. Book a consultation and start your design journey with OgeDecor.
                        </p>
                        <Link
                            href="/contact"
                            className="inline-block bg-gold px-6 py-4 text-sm font-bold uppercase tracking-widest text-on-gold transition-colors hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                        >
                            Start Your Design Journey
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
