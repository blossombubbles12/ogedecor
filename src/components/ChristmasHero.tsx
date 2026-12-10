import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./ChristmasHero.module.css";

export default function ChristmasHero() {
  return (
    <section className={styles.hero} aria-labelledby="christmas-heading">
      <div className={styles.copy}>
        <h1 id="christmas-heading" className={styles.heading}>
          Make Room <em>for Christmas</em>
        </h1>
        <p className={styles.description}>
          A cosy seat, a sculptural side table, and a place to welcome your favourite people.
        </p>
        <Link href="/shop" className={styles.shopLink}>
          Shop the collection <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
      <div className={styles.scene}>
        <Image
          src="/christmas-living-room.webp"
          alt="Forest-green corduroy sofa beside a white scalloped side table in a sunlit room decorated for Christmas"
          fill
          sizes="(min-width: 1540px) 825px, (min-width: 900px) 55vw, calc(100vw - 32px)"
          preload
          className={styles.photo}
        />
      </div>
    </section>
  );
}
