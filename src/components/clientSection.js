"use client";

import React from "react";
import Image from "next/image";
import styles from "../styles/clientSection.module.css";

// Import logos
import logo1 from "../../public/logo1.png";
import logo2 from "../../public/logo2.png";
import logo3 from "../../public/logo3.png";
import logo4 from "../../public/logo4.png";
import logo5 from "../../public/logo5.png";
import logo6 from "../../public/logo6.png";
import logo7 from "../../public/logo7.png";
import logo8 from "../../public/logo8.png";

// Background
import background from "../../public/background.png";

const clients = [
  { src: logo1, alt: "Nano Hospitals" },
  { src: logo2, alt: "Greenview Partnering Wellness" },
  { src: logo3, alt: "Kasipu" },
  { src: logo4, alt: "Padkashala" },
  { src: logo5, alt: "Naga's" },
  { src: logo6, alt: "Bhishmas Restaurant" },
  { src: logo7, alt: "Magari Furniture" },
  { src: logo8, alt: "Bubble Time" },
];

const ClientSection = () => {
  return (
    <section
      className={styles.section}
      style={{
        backgroundImage: `url(${background.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <h2 className={styles.title}>Hydrating India’s Finest</h2>
      <p className={styles.subtitle}>
        From boardrooms to banquets — we’re their hydration partner.
      </p>

      <div className={styles.grid}>
        {clients.map((client, index) => (
          <div key={index} className={`${styles.card} ${styles.fadeIn}`}>
            <div className={styles.logoCircle}>
              <div className={styles.logoWrapper}>
                <Image
                  src={client.src}
                  alt={client.alt}
                  className={styles.logoImage}
                  fill
                  sizes="150px"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ClientSection;
