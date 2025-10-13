"use client";

import React from "react";
import Navbar from "../../components/layout/navbar"; 
import Footer from "../../components/layout/footer"; 
import Image from "next/image";
import { motion } from "framer-motion";
import styles from "../../styles/product.module.css";

import whiteBg from "../../../public/whitebackground.png";
import orangeBg from "../../../public/background.png";

import bottle1 from "../../../public/herosection.png";
import bottle2 from "../../../public/herosection.png";
import bottle3 from "../../../public/herosection.png";
import bottle4 from "../../../public/herosection.png";

import qr1 from "../../../public/herosection.png";
import qr2 from "../../../public/herosection.png";
import qr3 from "../../../public/herosection.png";
import qr4 from "../../../public/herosection.png";

import jar20L from "../../../public/herosection.png";

export default function Products() {
  const glassBottles = [
    { title: "PREMIUM ROYISH", img: bottle1 },
    { title: "ROYISH SIGNATURE", img: bottle2 },
    { title: "ROYISH ZEN", img: bottle3 },
    { title: "ROYISH LONGNECK", img: bottle4 },
  ];

  const qrBottles = [
    { title: "Square - 300ml, 500ml, 1000ml", img: qr1 },
    { title: "ZEN - 300ml, 500ml, 1000ml", img: qr2 },
    { title: "CCD - 300ml, 500ml, 1000ml", img: qr3 },
    { title: "Exclusive Design - 300ml, 500ml, 1000ml", img: qr4 },
  ];

  return (
    <>
      <Navbar />

      <main className={styles.main}>
        {/* ===== TOP BANNER ===== */}
        <section
          className={styles.topBanner}
          style={{
            position: "relative",
            backgroundImage: `url(${orangeBg.src})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            minHeight: "300px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <motion.div
            style={{
              position: "relative",
              zIndex: 1,
              textAlign: "center",
              color: "#fff",
              textShadow: "0px 2px 6px rgba(0,0,0,0.5)",
              padding: "20px",
            }}
          >
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Your Hydration, Your Style
            </motion.h1>
          </motion.div>
        </section>

        {/* ===== PREMIUM ALKALINE GLASS WATER BOTTLE ===== */}
        <section
          id="premiumGlass" // ✅ Anchor ID
          className={`${styles.productSection} ${styles.whiteBackground}`}
          style={{ backgroundImage: `url(${whiteBg.src})`, backgroundSize: "cover", backgroundPosition: "center" }}
        >
          <div className={styles.backgroundOverlay}></div>

          <motion.h2
            className={styles.mainTitle}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            PREMIUM ALKALINE GLASS WATER BOTTLE
          </motion.h2>

          <div className={styles.whiteContent}>
            <div className={styles.bottleGrid}>
              {glassBottles.map((bottle, index) => (
                <motion.div
                  key={index}
                  className={styles.bottleCard}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: index * 0.2 }}
                >
                  <h3>{bottle.title}</h3>
                  <Image
                    src={bottle.img}
                    alt={bottle.title}
                    className={styles.bottleImage}
                  />
                </motion.div>
              ))}
            </div>

            <motion.div
              className={styles.textBlock}
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h4>Eco-Friendly Hydration from Nature&apos;s Best</h4>
              <p>
                Prakruthi Minerals, based in the heart of Bengaluru, is dedicated to offering the purest mineral glass water bottles in 300ml, 500ml, and 750ml. Our mission is to bring you closer to nature by ensuring every sip of water is as refreshing and clean as intended by the earth itself. Emphasizing sustainability and quality, we take pride in our commitment to environmental responsibility while delivering unmatched purity and taste.
              </p>
              <p>
                Nestled in the vibrant city of Bengaluru, Prakruthi Minerals was founded with a clear and purposeful vision: to reconnect people with the purity of nature through every sip of water. Our flagship product — mineral glass water bottles — is available in three convenient sizes: 300ml, 500ml, and 750ml, each crafted to support a healthier, more sustainable lifestyle.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ===== CUSTOMIZED WATER BOTTLE WITH QR CODE SPECIALIZATION ===== */}
        <section
          id="customizeQR" // ✅ Anchor ID
          className={`${styles.productSection} ${styles.orangeBackground}`}
          style={{
            backgroundImage: `url(${orangeBg.src})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            color: "#fff",
            position: "relative",
            paddingTop: "80px", // ✅ Ensure heading is visible at top
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: "rgba(0,0,0,0.1)",
              zIndex: 0,
            }}
          />

          {/* Heading moved OUT of absolute/motion wrapper */}
          <motion.h2
            className={styles.mainTitle}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ position: "relative", zIndex: 1 }}
          >
            CUSTOMIZED WATER BOTTLE WITH QR CODE SPECIALIZATION
          </motion.h2>

          <motion.div
            className={styles.qrTextLeftUpdated}
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            style={{ color: "#fff", position: "relative", zIndex: 1 }}
          >
            <h3>BrandiT Customizable Options</h3>
            <ul>
              <li>You Get To Pick Your Choice Of Shape For Your Bottle</li>
              <li>You Have A Choice Of Three Different Sizes Of Bottles</li>
              <li>The Most Unique Sticker Designs Will Be Provided From Us.</li>
            </ul>
            <p>
              We offer QR code customization services that can be placed on our packaged drinking water bottles. These QR codes provide convenient access to various features and services for our hotel clients. When scanned, the QR code can display the hotel menu, allowing customers to easily browse and order their desired meals.
            </p>
          </motion.div>

          <div className={styles.qrGridUpdatedFinal} style={{ position: "relative", zIndex: 1 }}>
            {qrBottles.map((qr, index) => (
              <motion.div
                key={index}
                className={`${styles.qrCard} ${index === 3 ? styles.centerFourth : ""}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
              >
                <h4>{qr.title}</h4>
                <Image src={qr.img} alt={qr.title} className={styles.qrImageUpdated} />
              </motion.div>
            ))}
          </div>
        </section>

        {/* ===== 20 LITER JAR ===== */}
        <section
          id="jar20L" // ✅ Anchor ID
          className={`${styles.productSection} ${styles.whiteBackground}`}
          style={{ backgroundImage: `url(${whiteBg.src})`, backgroundSize: "cover", backgroundPosition: "center" }}
        >
          <div className={styles.backgroundOverlay}></div>

          <motion.h2
            className={styles.mainTitle}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            20 LITER JAR
          </motion.h2>

          <div className={styles.jarSection}>
            <div className={styles.jarImageContainer}>
              <Image src={jar20L} alt="20 Liter Jar" className={styles.jarImage} />
            </div>
            <div className={styles.jarContent}>
              <p>Royish signature has food grade unique cap seal.</p>
              <ul>
                <li>Unique QR code to identify and track each water jar. In-house lab tests quality hourly.</li>
                <li>Royish signature bottles are designed for reuse.</li>
                <li>Professional cleaning systems use cleaning agents, disinfectants, and rinses.</li>
                <li>Bottles are cleaned with dedicated jets in separate compartments, distinct from the cleaning zone.</li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
