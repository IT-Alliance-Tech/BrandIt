"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import styles from "../styles/glassBottle.module.css";

// Import images from assets (not public folder)
import bottle1 from "../../public/heroSection.png";
import bottle2 from "../../public/heroSection.png";
import bottle3 from "../../public/heroSection.png";
import bottle4 from "../../public/heroSection.png";

const images = [bottle1, bottle2, bottle3, bottle4];

const GlassBottle = () => {
  const [current, setCurrent] = useState(0);

  // Auto slide every 4s
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleDotClick = (index) => {
    setCurrent(index);
  };

  return (
    <section className={styles.section}>
      {/* Left Side - Text */}
      <div className={styles.textBox}>
        <h2 className={styles.heading}>Why Our Glass Bottle ?</h2>
        <p>
          ▶ <b>BrandIT</b> glass water bottles are crafted from the finest mineral glass,
          ensuring a pure, refreshing taste while being eco-friendly. Elevate
          your hydration experience with a blend of nature’s purity and elegant style.
        </p>
        <p>
          ▶ At <b>BrandIT</b>, our commitment to safety and quality is paramount,
          especially when it comes to packaging products that come into contact with consumables.
        </p>
        <p>
          ▶ Food-grade ink is specifically designed to meet stringent safety standards.
          BrandIT provides food-grade premium roll-on pilfer-proof aluminum caps.
        </p>
        <p>
          ▶ ROPP caps provide tamper-evidence, leaving visible signs of tampering.
          They are recyclable and eco-friendly.
        </p>
      </div>

      {/* Right Side - Slider Images */}
      <div className={styles.imageBox}>
        {images.map((img, index) => (
          <Image
            key={index}
            src={img}
            alt={`Bottle ${index + 1}`}
            className={`${styles.image} ${index === current ? "active" : ""}`}
            fill
          />
        ))}

        {/* Dots Navigation */}
        <div className={styles.dots}>
          {images.map((_, index) => (
            <div
              key={index}
              className={`${styles.dot} ${index === current ? "active" : ""}`}
              onClick={() => handleDotClick(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default GlassBottle;
