"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link"; 
import styles from "../styles/jarSection.module.css";

import mainJarImage from "../../public/herosection.png"; // 20 Liter Jar image
import bgImage from "../../public/background.png"; // orange pattern background

const JarSection = () => {
  const points = [
    "Royish signature has food grade unique cap seal.",
    "Unique QR code provided to identify and track each individual water jar.",
    "Royish signature bottles are specially designed for reuse.",
    "Professional bottle cleaning systems use a sequence of cleaning agents, disinfectants, and clean water rinses.",
    "Cleaning is done using dedicated jets and separate compartments for each process. Bottles are rinsed in a dedicated area, distinct from the cleaning zone.",
    "In-house laboratory conducts water quality tests every hour."
  ];

  return (
    <section
      className={styles.jarSection}
      style={{ backgroundImage: `url(${bgImage.src})` }}
    >
      {/* Heading */}
      <h2 className={styles.heading}>20 Liter Jar</h2>

      <div className={styles.contentContainer}>
        {/* Image Box */}
        <div className={styles.imageBox}>
          <Image
            src={mainJarImage}
            alt="20 Liter Jar"
            className={styles.bottleImage}
            priority
          />
        </div>

        {/* Text Content */}
        <div className={styles.textContent}>
          <ul className={styles.pointsList}>
            {points.map((point, index) => (
              <li key={index} className={styles.pointItem}>
                <span className={styles.arrow}>➤</span>
                <span className={styles.pointText}>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

     
      <div className={styles.buttonContainer}>
        <Link href="/products#jar20L">
          <button className={styles.readMoreBtn}>KNOW MORE</button>
        </Link>
      </div>
    </section>
  );
};

export default JarSection;
