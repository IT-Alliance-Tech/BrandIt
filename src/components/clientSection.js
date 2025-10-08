"use client";

import React from "react";
import Image from "next/image";
import styles from "../styles/clientSection.module.css";

// Import your logos
import nano from "../../public/heroSection.png";
import greenview from "../../public/heroSection.png";
import kasipu from "../../public/heroSection.png";
import padkashala from "../../public/heroSection.png";
import nagas from "../../public/heroSection.png";
import bhishmas from "../../public/heroSection.png";
import magari from "../../public/heroSection.png";
import bubble from "../../public/heroSection.png";

// Import your background image
import background from "../../public/background.png"; // replace with your image

const clients = [
  { src: nano, alt: "Nano Hospitals" },
  { src: greenview, alt: "Greenview Partnering Wellness" },
  { src: kasipu, alt: "Kasipu" },
  { src: padkashala, alt: "Padkashala" },
  { src: nagas, alt: "Naga's" },
  { src: bhishmas, alt: "Bhishmas Restaurant" },
  { src: magari, alt: "Magari Furniture" },
  { src: bubble, alt: "Bubble Time" },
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
