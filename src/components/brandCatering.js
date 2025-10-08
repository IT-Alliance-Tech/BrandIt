"use client";
import React from "react";
import { motion } from "framer-motion";
import { FaLeaf, FaShieldAlt, FaWineBottle, FaRecycle } from "react-icons/fa";
import styles from "../styles/brandCatering.module.css";

// Background image
import whiteBg from "../../public/whitebackground.png";

const features = [
  {
    id: 1,
    icon: <FaLeaf />,
    text: "BrandIT glass water bottles are crafted from the finest mineral glass, ensuring a pure, refreshing taste while being eco-friendly. Elevate your hydration experience with a blend of nature's purity and elegant style.",
  },
  {
    id: 2,
    icon: <FaShieldAlt />,
    text: "At BrandIT our commitment to safety and quality is paramount, especially when it comes to packaging products that come into contact with consumables. This dedication is exemplified by our use of food-grade ink for labelling bottles.",
  },
  {
    id: 3,
    icon: <FaWineBottle />,
    text: "BrandIT food-grade ink is specifically designed to meet stringent safety standards, ensuring that any interaction with the bottle's contents poses no risk to consumer health. BrandiT provides Food grade Premium Roll-On Pilfer Proof Aluminum Caps.",
  },
  {
    id: 4,
    icon: <FaRecycle />,
    text: "BrandIT ROPP caps provide tamper-evidence, as any attempt to open the bottle will leave visible signs of tampering, adding an extra layer of protection against product contamination. ROPP screw caps are also environmentally friendly due to their recyclability.",
  },
];

const BrandCatering = () => {
  return (
    <section className={styles.featuresSectionWhiteBg}>
      {/* Background overlay */}
      <div
        className={styles.bgImageOverlay}
        style={{ backgroundImage: `url(${whiteBg.src})` }}
      ></div>

      <motion.h2
        className={styles.sectionTitle}
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Why Our Glass Bottle
      </motion.h2>

      <div className={styles.featuresGrid2x2}>
        {features.map((feature, index) => (
          <motion.div
            key={feature.id}
            className={styles.featureBoxShadowOrange}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <div className={styles.iconCircleSimple}>{feature.icon}</div>
            <p className={styles.featureText}>{feature.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default BrandCatering;
