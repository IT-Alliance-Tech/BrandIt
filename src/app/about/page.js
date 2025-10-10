"use client";

import React from "react";
import Navbar from "../../components/layout/navbar"; 
import Footer from "../../components/layout/footer"; 
import Image from "next/image";
import { motion } from "framer-motion";
  import styles from "../../styles/about.module.css";

// Images
import AboutImg from "../../../public/herosection.png";
import CommitmentImg from "../../../public/herosection.png";

// Background Images
import WhatWeDoBg from "../../../public/background.png"; // same for banner & What We Do
import WhoWeAreBg from "../../../public/Whitebackground.png";
import CommitmentBg from "../../../public/Whitebackground.png";

const About = () => {
  return (
    <>
      <Navbar />

      <div className={styles.aboutPage}>
        {/* Banner */}
        <section
          className={styles.banner}
          style={{
            position: "relative",
            backgroundImage: `url(${WhatWeDoBg.src})`,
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
              initial={{ opacity: 0, y: -40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              About Us
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Purity in every drop, trust in every bottle.
            </motion.p>
          </motion.div>
        </section>

        {/* Who We Are */}
        <section className={styles.sectionAlt} style={{ position: "relative" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `url(${WhoWeAreBg.src})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              opacity: 0.18,
              zIndex: 0,
            }}
          />
          <motion.div
            className={styles.textContainer}
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            style={{ position: "relative", zIndex: 1 }}
          >
            <h2>Who We Are?</h2>
            <p>
              Prakruthi Minerals is a certified manufacturer of mineral water, alkaline water, and non-alcoholic beverages, serving both retail and institutional markets. With over a decade of experience, we are known for our commitment to purity, quality, and innovation. Accredited by FSSAI and ISO 9001:2015, every step from sourcing to delivery is guided by safety, integrity, and sustainability.
            </p>
          </motion.div>
          <motion.div
            className={styles.imageContainer}
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            style={{ position: "relative", zIndex: 1 }}
          >
            <Image src={AboutImg} alt="Who We Are" className={styles.imageRounded} />
          </motion.div>
        </section>

        {/* What We Do & Our Products */}
        <section
          className={styles.highlightSection}
          style={{
            position: "relative",
            backgroundImage: `url(${WhatWeDoBg.src})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            What We Do & Our Products
          </motion.h2>

          <div className={styles.cardContainer}>
            <motion.div
              className={styles.card}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className={styles.iconCircle}>💧</div>
              <h3>What We Do</h3>
              <p>
                We run a fully automated, hygienic processing plant ensuring high-quality water. Our 7-stage purification system removes contaminants while preserving essential minerals. Every process is monitored for safety, quality, and consistency.
              </p>
            </motion.div>

            <motion.div
              className={styles.card}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className={styles.iconCircle}>🥤</div>
              <h3>Our Products</h3>
              <p>
                BrandiT water is available in 300ml, 500ml, and 750ml bottles, sealed with food-grade caps. Our range includes distilled, purified, and enriched water with electrolytes and trace minerals for hydration and health, suitable for everyday use and special occasions.
              </p>
            </motion.div>

            <motion.div
              className={styles.card}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <div className={styles.iconCircle}>🌍</div>
              <h3>Our Vision</h3>
              <p>
                We aim to redefine hydration by delivering pure, safe, and sustainable water. Prakruthi strives to set benchmarks in quality, innovation, and environmental responsibility while making superior hydration accessible to all.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Our Identity & Commitment */}
        <section className={styles.commitment} style={{ position: "relative" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `url(${CommitmentBg.src})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              opacity: 0.18,
              zIndex: 0,
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            style={{ position: "relative", zIndex: 1 }}
          >
            <h2>Our Identity & Commitment</h2>
            <p>
              Behind our operations is a team of skilled professionals dedicated to excellence at every step. From sourcing to sealing, we uphold integrity, hygiene, and innovation — making Prakruthi a brand consumers can trust.
            </p>
          </motion.div>

          <motion.div
            className={styles.commitmentImage}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            style={{ position: "relative", zIndex: 1 }}
          >
            <Image
              src={CommitmentImg}
              alt="Our Commitment"
              className={styles.imageRoundedLarge}
            />
          </motion.div>
        </section>
      </div>

      <Footer />
    </>
  );
};

export default About;
