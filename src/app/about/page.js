"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
  import styles from "../../styles/about.module.css";

// Images
import AboutImg from "../../../public/herosection.png";
import CommitmentImg from "../../../public/herosection.png";

const About = () => {
  return (
    <div className={styles.aboutPage}>
      {/* Banner */}
      <section className={styles.banner}>
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          About Us
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Purity in every drop, trust in every bottle.
        </motion.p>
      </section>

      {/* Who We Are */}
      <section className={styles.sectionAlt}>
        <motion.div
          className={styles.textContainer}
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2>Who We Are?</h2>
          <p>
            Paarkikh Minerals is a trusted name in the world of mineral water and soft drinks.
            With over a decade of experience, our brand stands as a symbol of purity, innovation, and
            environmental responsibility. Every drop we produce is filtered through a seven-stage
            purification system to maintain perfect mineral balance.
          </p>
        </motion.div>
        <motion.div
          className={styles.imageContainer}
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Image src={AboutImg} alt="Who We Are" className={styles.imageRounded} />
        </motion.div>
      </section>

      {/* What We Do & Our Products */}
      <section className={styles.highlightSection}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          What We Do & Our Products
        </motion.h2>

        <div className={styles.cardContainer}>
          <motion.div
            className={styles.card}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className={styles.iconCircle}>💧</div>
            <h3>What We Do</h3>
            <p>
              We operate a fully automated, state-of-the-art processing plant designed to meet
              the highest standards of hygiene and quality. From source to seal, every stage
              reflects precision and care — guaranteeing water that’s as natural as it is refreshing.
            </p>
          </motion.div>

          <motion.div
            className={styles.card}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className={styles.iconCircle}>🥤</div>
            <h3>Our Products</h3>
            <p>
              We offer premium mineral water in multiple sizes (300ml, 500ml, 750ml) and packaging
              options tailored for both individual and institutional use — each bottle sealed
              with precision for unmatched freshness and quality.
            </p>
          </motion.div>

          <motion.div
            className={styles.card}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <div className={styles.iconCircle}>🌍</div>
            <h3>Our Vision</h3>
            <p>
              To redefine hydration by offering pure, sustainable, and accessible mineral water
              while minimizing environmental impact and inspiring a culture of health and trust.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Identity & Commitment */}
      <section className={styles.commitment}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <h2>Our Identity & Commitment</h2>
          <p>
            At Paarkikh Minerals, our identity is defined by integrity and innovation. Our team of
            professionals ensures that every product delivered maintains our promise of quality,
            hygiene, and sustainability — bottled with care and backed by science.
          </p>
        </motion.div>
        <motion.div
          className={styles.commitmentImage}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <Image
            src={CommitmentImg}
            alt="Our Commitment"
            className={styles.imageRoundedLarge}
          />
        </motion.div>
      </section>
    </div>
  );
};

export default About;
