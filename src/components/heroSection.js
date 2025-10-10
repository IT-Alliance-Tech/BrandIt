// components/HeroSection.js
import React from "react";
import styles from "../styles/heroSection.module.css";
import Image from "next/image";
import heroBg from "../../public/heroSection.png";

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      {/* Background Image */}
      <div className={styles.background}>
        <Image
          src={heroBg}
          alt="Background"
          fill
          className={styles.zoom}
        />
      </div>

      {/* Content */}
      <div className={styles.content}>
        <h1>PRAKRUTHI MINERALS</h1>
        <h3>A unit of Yashas Groups</h3>
        <p>Manufacturer of Premium Quality Mineral Water in Customized Glass Bottles</p>
        <button className={styles.cta}>EXPLORE PRODUCTS</button>
      </div>
    </section>
  );
}
