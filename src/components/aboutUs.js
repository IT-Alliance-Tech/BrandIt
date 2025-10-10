import Head from "next/head";
import Link from "next/link";
import styles from "../styles/aboutUs.module.css"; // CSS module

// Import the background image
import bgImage from "../../public/background.png"; // ⬅️ Put your orange image here

export default function AboutUs() {
  return (
    <>
      <Head>
        <title>Prakruthi Minerals</title>
        <meta name="description" content="Premium mineral glass water bottles" />
      </Head>

      <main className={styles.main}>
        {/* ✅ About Section */}
        <section
          className={styles.aboutSection}
          style={{ backgroundImage: `url(${bgImage.src})` }}
        >
          <div className={styles.container}>
            <h2 className={styles.title}>About Prakruthi Minerals</h2>
            <p className={styles.text}>
              In partnership with <span className={styles.highlight}>Brandit</span> at{" "}
              <span className={styles.highlight}>Prakruthi Minerals</span>, we deliver
              premium–quality mineral Glass water bottle through a 7–stage purification
              process, ensuring purity and health benefits in every sip. Our customized
              glass bottles come with QR code branding, unique sticker designs, and
              elegant ROPP aluminum caps, making them perfect for premium brands and
              businesses. Committed to sustainability, we use 100% reusable glass,
              reducing our carbon footprint while maintaining eco–friendly packaging.
              With a fully automated bottling system, NABL–certified quality checks,
              and tamper–proof sealing, we guarantee the highest safety and hygiene
              standards. Additionally, our secure, temperature–controlled transportation
              ensures on–time delivery, preserving freshness from our facility to your hands.
            </p>
            <Link href="#">
              <button className={styles.button}>Know More</button>
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
