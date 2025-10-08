import Image from "next/image";
import styles from "../../styles/product.module.css";

// ✅ Import images
import glass1 from "../../../public/herosection.png";
import glass2 from "../../../public/herosection.png";
import glass3 from "../../../public/herosection.png";
import glass4 from "../../../public/herosection.png";

import qr1 from "../../../public/herosection.png";
import qr2 from "../../../public/herosection.png";
import qr3 from "../../../public/herosection.png";
import qr4 from "../../../public/herosection.png";

import jar from "../../../public/herosection.png";

export default function Home() {
  return (
    <main className={styles.main}>
      {/* HEADER */}
      <header className={styles.header}>
        <h1>Pick Your Hydration. Purified, Ionized & Perfectly Sealed</h1>
        <p>pH 8.5+ | BPA-Free | Electrolyte Enriched | FSSAI & ISO Certified</p>
      </header>

      {/* SECTION 1 - GLASS BOTTLES */}
      <section className={`${styles.section} ${styles.fullWidth} ${styles.glassSection}`}>
        <div className={styles.alignSection}>
          <div className={styles.textBlock}>
            <h2>1. Discover Our Signature Glass Bottle Range</h2>
            <p className={styles.subtitle}>Eco-friendly. Elegant. Enriched for better hydration.</p>
            <p className={styles.desc}>
              Our glass water bottles are crafted for sustainability and style.
              Available in 300ml, 500ml, and 750ml sizes, each bottle reflects purity
              and elegance — designed to enhance your hydration journey while caring
              for the planet.
            </p>
          </div>
          <div className={styles.imageGrid}>
            {[glass1, glass2, glass3, glass4].map((glass, index) => (
              <div
                key={index}
                className={`${styles.imageBox} ${styles.animateZoom}`}
                style={{ animationDelay: `${index * 0.3}s` }}
              >
                <Image src={glass} alt={`Glass Bottle ${index + 1}`} className={styles.productImg} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2 - QR CUSTOMIZATION */}
      <section className={`${styles.section} ${styles.orange} ${styles.fullWidth}`}>
        <div className={styles.alignSection}>
          <div className={styles.textBlock}>
            <h2>2. Customized Water Bottle with QR Code Specialization</h2>
            <p className={styles.subtitle}>
              Create an interactive hydration experience for your customers.
            </p>
            <ul className={styles.features}>
              <li>Pick your preferred bottle shape and design.</li>
              <li>Choose from 300ml, 500ml, and 1000ml sizes.</li>
              <li>Get unique, personalized QR sticker designs from us.</li>
            </ul>
            <p className={styles.desc}>
              Our QR-enabled bottles are perfect for hotels and restaurants — guests
              can instantly scan to view menus, information, or loyalty programs,
              offering a digital experience with every sip.
            </p>
          </div>
          <div className={styles.imageGrid}>
            {[qr1, qr2, qr3].map((qr, index) => (
              <div
                key={index}
                className={`${styles.imageBox} ${styles.animateSlideRight}`}
                style={{ animationDelay: `${index * 0.3}s` }}
              >
                <Image src={qr} alt={`QR Bottle ${index + 1}`} className={styles.productImg} />
              </div>
            ))}
            <div
              className={`${styles.imageBox} ${styles.animateSlideRight}`}
              style={{ animationDelay: `0.9s` }}
            >
              <Image src={qr4} alt="QR Bottle 4" className={styles.productImg} />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 - 20L JAR */}
      <section className={`${styles.section} ${styles.fullWidth} ${styles.jarDesign}`}>
        <div className={styles.alignSection}>
          <div className={styles.textBlock}>
            <h2>3. 20 Liter Jar</h2>
            <p className={styles.subtitle}>Hydrate Smart. Scan. Sip. Sustain.</p>
            <ul className={styles.features}>
              <li>Unique QR code for tracking each jar.</li>
              <li>Professionally cleaned and quality tested every hour.</li>
              <li>Royish signature bottles designed for reuse and sustainability.</li>
            </ul>
          </div>
          <div className={`${styles.imageBox} ${styles.animateSlideLeft}`}>
            <Image src={jar} alt="20L Water Jar" className={styles.productImg} />
          </div>
        </div>
      </section>
    </main>
  );
}
