"use client";

import React from "react";
import Image from "next/image";
import styles from "../styles/clientSection.module.css";

// Import your logos
import nano from "../../public/herosection.png";
// Import your background image
import background from "../../public/background.png"; // replace with your image

const clients = [
  { src: nano, alt: "Nano Hospitals" },
  { src: nano, alt: "Greenview Partnering Wellness" },
  { src: nano, alt: "Kasipu" },
  { src: nano, alt: "Padkashala" },
  { src: nano, alt: "Naga's" },
  { src: nano, alt: "Bhishmas Restaurant" },
  { src: nano, alt: "Magari Furniture" },
  { src: nano, alt: "Bubble Time" },
];

const ClientsSection = () => {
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
          <div key={index} className={styles.card}>
            <Image src={client.src} alt={client.alt} width={100} height={100} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default ClientsSection;
