"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaLeaf, FaShieldAlt, FaWineBottle, FaRecycle } from "react-icons/fa";
import styles from "../../styles/whyUs.module.css";

// Images
import orangeBg from "../../../public/background.png";
import whiteBg from "../../../public/whitebackground.png";
import bottlesTop from "../../../public/herosection.png";
import bottlesBottom from "../../../public/herosection.png";
import capsImage from "../../../public/herosection.png"; // ✅ your caps image file

const WhyUs = () => {
  const pointsTop = [
    {
      id: "01",
      text: (
        <>
          <span className={styles.highlight}>BrandIT</span> glass water bottles are crafted from the finest mineral glass, ensuring a pure, refreshing taste while being eco-friendly. Elevate your hydration experience with a blend of nature's purity and elegant style.
        </>
      ),
    },
    {
      id: "02",
      text: (
        <>
          At <span className={styles.highlight}>BrandIT</span> , our commitment to safety and quality is paramount, especially when it comes to packaging products that come into contact with consumables. This dedication is exemplified by our use of food-grade ink for labelling bottles.
        </>
      ),
    },
    {
      id: "03",
      text: (
        <>
          <span className={styles.highlight}>BrandIT</span> providing Food grade Premium Roll-On Pilfer Proof Aluminum Caps. ROPP caps provide tamper-evidence, as any attempt to open the bottle will leave visible signs of tampering, adding an extra layer of protection against product.
        </>
      ),
    },
  ];

  const pointsBottom = [
    {
      id: "04",
      text: (
        <>
          <span className={styles.highlight}>BrandIT</span> by integrating eco-friendly storage solutions with high safety standards in transportation, BrandiT demonstrates a steadfast commitment to protecting both the environment and consumer health. Our approach ensures that every drop.
        </>
      ),
    },
    {
      id: "05",
      text: (
        <>
          <span className={styles.highlight}>BrandIT</span> when it comes to transportation, BrandiT adheres to stringent safety standards. Our logistics team utilizes state-of-the-art techniques to ensure water is transported securely and efficiently. This includes temperature-controlled environments.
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
          <span className={styles.highlight}>BrandIT</span> glass water bottles are crafted from the finest mineral glass, ensuring a pure, refreshing taste while being eco-friendly. Elevate your hydration experience with a blend of nature's purity and elegant style.
        </>
      ),
    },
    {
      id: 2,
      icon: <FaShieldAlt />,
      text: (
        <>
          At <span className={styles.highlight}>BrandIT</span> our commitment to safety and quality is paramount, especially when it comes to packaging products that come into contact with consumables. This dedication is exemplified by our use of food-grade ink for labelling bottles.
        </>
      ),
    },
    {
      id: 3,
      icon: <FaWineBottle />,
      text: (
        <>
          <span className={styles.highlight}>BrandIT</span> food-grade ink is specifically designed to meet stringent safety standards, ensuring that any interaction with the bottle's contents poses no risk to consumer health. BrandiT Providing Food grade Premium Roll-On Pilfer Proof Aluminum Caps.
        </>
      ),
    },
    {
      id: 4,
      icon: <FaRecycle />,
      text: (
        <>
        
          <span className={styles.highlight}>BrandIT</span> ROPP caps provide tamper-evidence, as any attempt to open the bottle will leave visible signs of tampering, adding an extra layer of protection against product contamination. ROPP screw caps are also environmentally friendly due to their recyclability.
        </>
      ),
    },
  ];

  return (
    <div className={styles.whySection}>
      {/* Banner Section */}
      <section className={styles.bannerSection} style={{ backgroundImage: `url(${orangeBg.src})` }}>
        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Why Our Glass Bottle
        </motion.h2>
      </section>

      {/* Points Section */}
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

      {/* Features Section */}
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

      {/* ✅ Updated Caps Section */}
      <section className={styles.capsSection}>
        <div className={styles.capsContainer}>
          <motion.div
            className={styles.capsImageWrapper}
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: true }}
          >
            <div className={styles.imageBorder}>
              <Image src={capsImage} alt="Aluminum Caps" className={styles.capsImage} />
            </div>
          </motion.div>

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

            <div className={styles.capsGrid}>
              <div className={styles.capsBox}>
                <h4>SILVER CAPS</h4>
                <p>Offer a sleek, modern look associated with purity and sophistication.</p>
              </div>
              <div className={styles.capsBox}>
                <h4>COPPER CAPS</h4>
                <p>Provide a warm, inviting appearance with a luxurious metallic finish.</p>
              </div>
              <div className={styles.capsBox}>
                <h4>GOLD CAPS</h4>
                <p>Symbolize opulence and prestige, ideal for premium brands.</p>
              </div>
              <div className={styles.capsBox}>
                <h4>ROPP CAPS</h4>
                <p>Ensure tamper-evidence with visible signs if opened, ensuring safety.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default WhyUs;
