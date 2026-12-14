"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import styles from "./ChristmasHero.module.css";

const slides = [
  {
    heading: "Make Room",
    accent: "for Christmas",
    description: "A cosy seat, a sculptural side table, and a place to welcome your favourite people.",
    image: "/christmas-hero/living-room.webp",
    alt: "Forest-green corduroy sofa beside a white scalloped side table in a sunlit Christmas room",
    label: "Shop the collection",
    href: "/shop",
  },
  {
    heading: "Set the",
    accent: "Holiday Glow",
    description: "Warm pendant light for Christmas dinners that linger.",
    image: "/christmas-hero/pendant.webp",
    alt: "Black pendant lamp casting amber light over a Christmas dinner table",
    label: "Shop lighting",
    href: "/shop?category=Lighting",
  },
  {
    heading: "A Little",
    accent: "Christmas Colour",
    description: "A bright red knot cushion to dress up your favourite seat.",
    image: "/christmas-hero/knot-cushion.webp",
    alt: "Bright red woven knot cushion on an ivory sofa beside an olive-green throw",
    label: "Shop cushions",
    href: "/shop?q=throw+pillows",
  },
  {
    heading: "A Place for",
    accent: "Every Toast",
    description: "A scalloped side table for drinks and easy conversation.",
    image: "/christmas-hero/side-table.webp",
    alt: "White scalloped side table with a black crescent leg beside a sofa",
    label: "Shop side tables",
    href: "/shop?q=side+coffee+table",
  },
  {
    heading: "Stay a",
    accent: "Little Longer",
    description: "Make space for everyone on a plush corduroy sectional.",
    image: "/christmas-hero/sectional.webp",
    alt: "Charcoal corduroy sectional with a chaise and a rust-coloured throw",
    label: "Shop sofas",
    href: "/shop?category=Furniture&q=corduroy",
  },
];

const slideCount = slides.length;

export default function ChristmasHero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const rotating = !paused && !hovered && !focused && !reducedMotion;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!rotating) return;
    const timeout = window.setTimeout(() => setActive((active + 1) % slideCount), 6500);
    return () => window.clearTimeout(timeout);
  }, [active, rotating]);

  function move(direction: number) {
    setActive((current) => (current + direction + slideCount) % slideCount);
  }

  return (
    <section
      className={styles.hero}
      aria-label="OgeDecor Christmas collection"
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div
        className={styles.slides}
        aria-live={rotating ? "off" : "polite"}
        onTouchStart={(event) => {
          const touch = event.touches[0];
          touchStart.current = { x: touch.clientX, y: touch.clientY };
        }}
        onTouchCancel={() => { touchStart.current = null; }}
        onTouchEnd={(event) => {
          const start = touchStart.current;
          touchStart.current = null;
          if (!start) return;
          const touch = event.changedTouches[0];
          const dx = touch.clientX - start.x;
          const dy = touch.clientY - start.y;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
        }}
      >
        {slides.map((slide, index) => {
          const current = index === active;
          return (
            <div
              key={slide.image}
              className={styles.slide}
              data-active={current}
              inert={!current}
              aria-hidden={!current}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slideCount}`}
            >
              <div className={styles.copy}>
                <h1 className={styles.heading}>
                  {slide.heading} <span>{slide.accent}</span>
                </h1>
                <p className={styles.description}>{slide.description}</p>
                <Link href={slide.href} className={styles.shopLink} tabIndex={current ? 0 : -1}>
                  {slide.label} <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
              <div className={styles.scene}>
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  sizes="(max-width: 700px) max(100vw, 850px), max(100vw, 1056px)"
                  preload={index === 0}
                  className={styles.photo}
                />
              </div>
            </div>
          );
        })}
      </div>
      <div className={styles.controls}>
        <button type="button" aria-label="Previous slide" onClick={() => move(-1)}>
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        {slides.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            className={styles.dot}
            aria-label={`Show ${slide.heading} ${slide.accent}`}
            aria-current={index === active ? "true" : undefined}
            onClick={() => setActive(index)}
          />
        ))}
        <button type="button" aria-label="Next slide" onClick={() => move(1)}>
          <ChevronRight size={20} aria-hidden="true" />
        </button>
        {!reducedMotion && (
          <button type="button" aria-label={paused ? "Play slides" : "Pause slides"} onClick={() => setPaused(!paused)}>
            {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          </button>
        )}
      </div>
    </section>
  );
}
