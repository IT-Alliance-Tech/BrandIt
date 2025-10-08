"use client";
import React from "react";
import Image from "next/image";
import styles from "../styles/jarSection.module.css";

import mainJarImage from "../../public/herosection.png";
import backgroundImg from "../../public/background.png";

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
    <section className={styles.section}>
      <div className={styles.background}>
        <Image src={backgroundImg} alt="Background" layout="fill" objectFit="cover" />
      </div>

      <div className={styles.contentWrapper}>
        <div className={styles.textContent}>
          <h2 className={styles.fadeIn}>20 Liter Jar</h2>
          <ul>
            {points.map((point, index) => (
              <li
                key={index}
                className={styles.fadeIn}
                style={{ animationDelay: `${index * 0.3}s` }}
              >
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.imageWrapper}>
          <Image src={mainJarImage} alt="20 Liter Jar" className={styles.floatingImage} />
        </div>
      </div>
    </section>
  );
};

export default JarSection;
