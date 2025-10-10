"use client";
import React from "react";
import Image from "next/image";
import styles from "../styles/customized.module.css";

// Import images
import bottleImage from "../../public/herosection.png"; 
import bgImage from "../../public/Whitebackground.png"; // your orange bg with white pattern

const Customized = () => {
  const points = [
    "You Get To Pick Your Choice Of Shape For Your Bottle",
    "You Have A Choice Of Three Different Sizes Of Bottles",
    "The Most Unique Sticker Designs Will Be Provided From Us",
    "We offer QR code customization services that can be placed on our packaged drinking water bottles",
    "These QR codes provide convenient access to various features and services for our hotel clients",
    "When scanned, the QR code can display the hotel menu, allowing customers to easily browse and order their desired meals",
    "We proudly serve Weddings, Restaurants, Hospitality, Retail, Corporate sector, Urban Homes, Gyms, Hotels, and Catering Services with elegantly bottled alkaline water, crafted to elevate every occasion with purity and style",
  ];

  return (
    <section
      className={styles.customizedSection}
      style={{ backgroundImage: `url(${bgImage.src})` }}
    >
      {/* ✅ Centered Heading */}
      <h2 className={styles.heading}>
        Customized Water Bottle With QR Code Specialization
      </h2>

      <div className={styles.contentContainer}>
        {/* Left Image Box */}
        <div className={styles.imageBox}>
          <Image
            src={bottleImage}
            alt="Customized Bottle"
            className={styles.bottleImage}
            priority
          />
        </div>

        {/* Right Text */}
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

      {/* ✅ Button moved OUTSIDE to always be center */}
      <div className={styles.buttonContainer}>
        <button className={styles.readMoreBtn}>READ MORE</button>
      </div>
    </section>
  );
};

export default Customized;
