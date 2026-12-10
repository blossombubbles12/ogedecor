import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./ChristmasBanners.module.css";

const banners = [
  {
    id: "christmas-lighting",
    heading: "Set the Holiday Glow",
    description: "Warm pendant light for Christmas dinners that linger.",
    image: "/christmas-pendant.webp",
    alt: "Black pendant lamp glowing amber beside a warm ochre curtain",
    label: "Shop lighting",
    href: { pathname: "/shop", query: { category: "Lighting" } },
  },
  {
    id: "christmas-cushions",
    heading: "A Little Christmas Colour",
    description: "A bright red knot cushion to dress up your favourite seat.",
    image: "/christmas-knot-cushion.webp",
    alt: "Bright red woven knot cushion on a sunlit ivory sofa",
    label: "Shop cushions",
    href: { pathname: "/shop", query: { q: "throw pillows" } },
  },
];

export default function ChristmasBanners() {
  return (
    <div className={styles.banners}>
      {banners.map((banner) => (
        <section key={banner.id} className={styles.banner} aria-labelledby={banner.id}>
          <div className={styles.scene}>
            <Image
              src={banner.image}
              alt={banner.alt}
              fill
              sizes="(min-width: 1540px) 735px, (min-width: 768px) 48vw, calc(100vw - 32px)"
              className={styles.photo}
            />
          </div>
          <div className={styles.copy}>
            <h2 id={banner.id}>{banner.heading}</h2>
            <p>{banner.description}</p>
            <Link href={banner.href} className={styles.shopLink}>
              {banner.label} <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </section>
      ))}
    </div>
  );
}
