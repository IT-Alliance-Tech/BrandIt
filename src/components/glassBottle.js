"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link"; 
import styles from "../styles/glassBottle.module.css";
import bottleImage from "../../public/herosection.png"; // replace with your bottle image
import bgImage from "../../public/background.png"; // replace with your background image

const GlassBottle = () => {
  return (
    <section
      className={`${styles.mainSection} ${styles.fadeIn}`}
      style={{ backgroundImage: `url(${bgImage.src})` }}
    >
      <div className={styles.contentContainer}>
       
        <div className={`${styles.left} ${styles.fadeInLeft}`}>
          <h2 className={styles.heading}>
            Prakruthi Mineral: Event & Celebration Bottles
          </h2>
          <p className={styles.subHeading}>Make Every Event Memorable</p>

          <div className={styles.lineTextContainer}>
            <div className={styles.verticalLine}></div>
            <p className={styles.text}>
              Prakruthi Minerals, based in the heart of Bengaluru, is dedicated
              to offering the purest mineral <b>Glass water bottles</b> in
              300ml, 500ml, and 750ml. Our mission is to bring you closer to
              nature by ensuring every sip of water is as refreshing and clean
              as intended by the earth itself.
            </p>
          </div>
        </div>

        
        <div className={`${styles.middle} ${styles.fadeIn}`}>
        
          <div className={styles.centralHeadingContainer}>
            <h3>
              <span className={styles.whiteText}>Premium Glass Water Bottle</span>{" "}
              – Experience purity and elegance in every sip.
            </h3>
          </div>

          <Image
            src={bottleImage}
            alt="Premium Glass Water Bottles"
            className={styles.bottleImage}
            priority
          />
          
         
          <Link href="/products#premiumGlass">
            <button className={styles.readMoreBtn}>Read More</button>
          </Link>
        </div>

        
        <div className={`${styles.right} ${styles.fadeInRight}`}>
          <p className={styles.rightHeading}>
            <b>Alkaline water</b> is a type of water that has a higher pH level
            than regular drinking water, typically ranging from 8 to 9 on the pH
            scale. It often contains natural minerals such as calcium,
            potassium, and magnesium, which are believed to help neutralize acid
            in the body.
          </p>

          <ul className={styles.features}>
            <li>Elegant bottle silhouettes and sizes</li>
            <li>Tailored touch for every celebration</li>
            <li>Bespoke labels echo your theme</li>
            <li>Opulent caps – gold, copper, silver</li>
            <li>Seamless bulk fulfillment and delivery</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default GlassBottle;
