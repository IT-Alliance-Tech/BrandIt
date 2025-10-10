"use client";

import React from "react";
import { FaChartLine, FaTrophy, FaUsers } from "react-icons/fa";
import styles from "../styles/whyWorkWithUs.module.css";

const WhyWorkWithUs = () => {
  return (
    <section className={styles.whySection}>
      <h2 className={styles.title}>
        WHY WORK WITH US
        <span className={styles.underline}></span>
      </h2>

      <div className={styles.cards}>
        {/* Experience */}
        <div className={styles.card}>
          <FaChartLine className={`${styles.icon} ${styles.iconExperience}`} />
          <p className={styles.text}>10 YEARS EXPERIENCE</p>
        </div>

        {/* Awards */}
        <div className={styles.card}>
          <FaTrophy className={`${styles.icon} ${styles.iconAwards}`} />
          <p className={styles.text}>45 AWARDS</p>
        </div>

        {/* Clients */}
        <div className={styles.card}>
          <FaUsers className={`${styles.icon} ${styles.iconClients}`} />
          <p className={styles.text}>580+ TRUSTED CLIENTS</p>
        </div>
      </div>
    </section>
  );
};

export default WhyWorkWithUs;
