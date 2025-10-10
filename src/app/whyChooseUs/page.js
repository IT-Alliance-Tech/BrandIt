"use client";

import React from "react";
import Navbar from "../../components/layout/navbar";
import Footer from "../../components/layout/footer";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaLeaf, FaShieldAlt, FaWineBottle, FaRecycle } from "react-icons/fa";
import styles from "../../styles/whyChooseUs.module.css";

// Images
import orangeBg from "../../../public/background.png";
import whiteBg from "../../../public/whitebackground.png";
import bottlesTop from "../../../public/herosection.png";
import bottlesBottom from "../../../public/herosection.png";
import capsImage from "../../../public/herosection.png";

const WhyChooseUs = () => {
  const pointsTop = [
    {
      id: "01",
      text: (
        <>
          BrandIT glass water bottles are crafted from the finest mineral glass, ensuring
          durability, purity, and safety for every sip. Each bottle undergoes rigorous quality
          checks to maintain the highest standards.
        </>
      ),
    },
    {
      id: "02",
      text: (
        <>
          At BrandIT, our commitment to safety and quality is paramount. All our bottles are
          free from harmful chemicals, BPA-free, and tested for hygiene compliance at every
          stage.
        </>
      ),
    },
    {
      id: "03",
      text: (
        <>
          BrandIT provides Food-grade Premium Roll-On Pilfer Proof Aluminum Caps. These caps
          maintain freshness, ensure tamper-evidence, and are easy to reseal, guaranteeing
          product safety.
        </>
      ),
    },
  ];

  const pointsBottom = [
    {
      id: "04",
      text: (
        <>
          BrandIT integrates eco-friendly storage solutions with high safety standards.
          From warehouse to delivery, our glass bottles are stored to prevent breakage,
          contamination, and environmental harm.
        </>
      ),
    },
    {
      id: "05",
      text: (
        <>
          BrandIT ensures transportation adheres to stringent safety standards. Every
          shipment is handled carefully to preserve product integrity, cleanliness, and
          quality.
        </>
      ),
    },
  ];

  const features = [
    {
      id: 1,
      icon: <FaLeaf />,
      text: (
        <>
          BrandIT glass water bottles are crafted from premium mineral glass, providing
          superior clarity, durability, and eco-friendly reuse potential. Each bottle ensures
          pure taste without chemical interference.
        </>
      ),
    },
    {
      id: 2,
      icon: <FaShieldAlt />,
      text: (
        <>
          At BrandIT, our commitment to safety and hygiene is unparalleled. Every bottle
          passes multiple lab tests to guarantee cleanliness, BPA-free assurance, and safe
          consumption.
        </>
      ),
    },
    {
      id: 3,
      icon: <FaWineBottle />,
      text: (
        <>
          BrandIT provides Food-grade Premium Roll-On Pilfer Proof Aluminum Caps. These
          caps prevent tampering, preserve freshness, and are resealable for convenience.
        </>
      ),
    },
    {
      id: 4,
      icon: <FaRecycle />,
      text: (
        <>
          BrandIT ROPP screw caps are environmentally friendly due to their recyclability.
          Our bottles are designed for multiple uses, reducing plastic waste and promoting
          sustainability.
        </>
      ),
    },
  ];

  return (
    <>
      <Navbar />
      <div className={styles.whySection}>
        {/* Banner */}
        <section className={styles.bannerSection} style={{ backgroundImage: `url(${orangeBg.src})` }}>
          <motion.h2
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Why Our Glass Bottle
          </motion.h2>
        </section>

        {/* Points Top */}
        <section className={styles.pointsSection} style={{ backgroundImage: `url(${whiteBg.src})` }}>
          <div className={styles.sectionInner}>
            <div className={styles.pointsContainer}>
              <div className={`${styles.line} ${styles.lineTop}`}></div>
              {pointsTop.map((point, index) => (
                <motion.div
                  key={point.id}
                  className={styles.pointBox}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <div className={styles.pointCircle}>{point.id}</div>
                  <div className={styles.pointText}>{point.text}</div>
                </motion.div>
              ))}
            </div>
            <motion.div
              className={styles.imageContainer}
              initial={{ x: 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Image src={bottlesTop} alt="Bottle" className={styles.image} />
            </motion.div>
          </div>

          {/* Points Bottom */}
          <div className={`${styles.sectionInner} ${styles.bottomSection}`}>
            <motion.div
              className={styles.imageContainer}
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Image src={bottlesBottom} alt="Bottle group" className={styles.image} />
            </motion.div>
            <div className={styles.pointsContainer}>
              <div className={`${styles.line} ${styles.lineBottom}`}></div>
              {pointsBottom.map((point, index) => (
                <motion.div
                  key={point.id}
                  className={styles.pointBox}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <div className={styles.pointCircle}>{point.id}</div>
                  <div className={styles.pointText}>{point.text}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className={styles.featuresSection} style={{ backgroundImage: `url(${orangeBg.src})` }}>
          <motion.h2
            className={styles.sectionTitle}
            initial={{ opacity: 0, y: -40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Why Premium Glass Water Bottle
          </motion.h2>
          <div className={styles.featuresGrid}>
            {features.map((feature, index) => (
              <motion.div
                key={feature.id}
                className={styles.featureBox}
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <div className={styles.iconCircle}>{feature.icon}</div>
                <p>{feature.text}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Caps Section */}
        <section className={styles.capsSection}>
          <div className={styles.capsContainer}>
            {/* Image */}
            <motion.div
              className={styles.capsImageWrapper}
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9 }}
              viewport={{ once: true }}
            >
              <Image src={capsImage} alt="Aluminum Caps" className={styles.capsImage} />
            </motion.div>

            {/* Content */}
            <motion.div
              className={styles.capsContent}
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9 }}
              viewport={{ once: true }}
            >
              <h2>
                Providing Food Grade <span>Premium Roll-On</span>
                <br />
                <span>Pilfer Proof</span> Aluminum Caps
              </h2>

              {/* Caps Boxes Grid */}
              <div className={styles.capsGrid}>
                <motion.div
                  className={styles.capsBox}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0 }}
                  viewport={{ once: true }}
                >
                  <h4>Silver Caps</h4>
                  <p>Offer a sleek, modern look, often associated with purity and sophistication.</p>
                </motion.div>

                <motion.div
                  className={styles.capsBox}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <h4>Copper Caps</h4>
                  <p>Provide a warm and inviting appearance, adding a touch of luxury.</p>
                </motion.div>

                <motion.div
                  className={styles.capsBox}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  <h4>Gold Caps</h4>
                  <p>Ensure tamper-evidence, showing visible signs if tampered with, and add.</p>
                </motion.div>

                <motion.div
                  className={styles.capsBox}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  viewport={{ once: true }}
                >
                  <h4>ROPP Caps</h4>
                  <p>Ensure tamper-evidence, showing visible signs if tampered with, and add.</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
};

export default WhyChooseUs;
