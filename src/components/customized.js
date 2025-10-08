"use client";
import React from "react";
import Image from "next/image";
import styles from "../styles/customized.module.css";

// Import images
import bottleImage from "../../public/herosection.png"; // replace with your image
import bgImage from "../../public/Whitebackground.png"; // ✅ import your background image

const Customized = () => {
  const points = [
    "You get to pick your choice of shape for your bottle.",
    "You have a choice of three different sizes of bottles.",
    "The most unique sticker designs will be provided from us.",
    "We offer QR code customization services that can be placed on our packaged drinking water bottles.",
    "These QR codes provide convenient access to various features and services for our hotel clients.",
    "When scanned, the QR code can display the hotel menu, allowing customers to easily browse and order their desired meals.",
    "We proudly serve Weddings, Restaurants, Hospitality, Retail, Corporate Sector, Urban Homes, Gyms, Hotels, and Catering Services with elegantly bottled alkaline water, crafted to elevate every occasion with purity and style.",
  ];

  return (
    <section
      className={styles.customizedSection}
      style={{
        backgroundImage: `url(${bgImage.src})`, // ✅ inline background image from import
      }}
    >
      <div className={styles.overlay}>
        <div className={styles.contentContainer}>
          {/* ✅ Image now on LEFT */}
          <div className={styles.imageContainer}>
            <Image
              src={bottleImage}
              alt="Customized Bottle"
              className={styles.bottleImage}
              priority
            />
          </div>

          {/* ✅ Text content now on RIGHT */}
          <div className={styles.textContent}>
            <h2 className={styles.heading}>
              Customized Water Bottle with QR Code Specialization
            </h2>

            <ul className={styles.pointsList}>
              {points.map((point, index) => (
                <li key={index} className={styles.pointItem}>
                  <span className={styles.arrow}>➤</span> {point}
                </li>
              ))}
            </ul>

            <div className={styles.buttonContainer}>
              <button className={styles.readMoreBtn}>Read More</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Customized;
