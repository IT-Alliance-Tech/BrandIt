import React from "react";
import styles from "../styles/natural.module.css";

// Import images
import bgImage from "../../public/Whitebackground.png";
import ecoIcon from "../../public/eco.png";
import waterIcon from "../../public/water.png";
import healthIcon from "../../public/healthbenefits.png";
import organicIcon from "../../public/organic.png";
import globalIcon from "../../public/global.png";
import sustainableIcon from "../../public/Sustainable.png";

export default function Natural() {
  const features = [
    { icon: ecoIcon, title: "Eco-Friendly" },
    { icon: waterIcon, title: "Purified Water" },
    { icon: healthIcon, title: "Health Benefits" },
    { icon: organicIcon, title: "Organic Elements" },
    { icon: globalIcon, title: "Global Standards" },
    { icon: sustainableIcon, title: "Sustainable" },
  ];

  return (
    <section
      className={styles.featuresSection}
      style={{ backgroundImage: `url(${bgImage.src})` }}
    >
      <h2 className={styles.title}>Natural Elements for a Healthier Lifestyle</h2>
      <div className={styles.featuresContainer}>
        {features.map((feature, index) => (
          <div key={index} className={styles.featureCard}>
            <img src={feature.icon.src} alt={feature.title} className={styles.icon} />
            <p className={styles.featureTitle}>{feature.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
