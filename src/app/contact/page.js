"use client";
import React from "react";
import Image from "next/image";
import styles from "../../styles/contact.module.css";
import bottleImg from "../../../public/herosection.png"; // replace with your image path
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const contactInfo = [
  {
    icon: <FaPhoneAlt />,
    title: "Phone Number",
    detail: "+91 9900135655",
  },
  {
    icon: <FaEnvelope />,
    title: "E-mail",
    detail: "branditprakruthiminerals@gmail.com",
  },
  {
    icon: <FaMapMarkerAlt />,
    title: "Address",
    detail:
      "Sy.No.27, Maragondanahalli, Near Diamond PU College Bidarahalli Hubli, KR Puram Post.",
  },
];

const Contact = () => {
  return (
    <div className={styles.contactPage}>
      {/* ===== Banner Section ===== */}
      <section className={styles.bannerSection}>
        <h1>Contact Us</h1>
      </section>

      {/* ===== Info Section ===== */}
      <section className={styles.infoSection}>
        {contactInfo.map((item, index) => (
          <div key={index} className={styles.infoCard}>
            <div className={styles.icon}>{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
          </div>
        ))}
      </section>

      {/* ===== Redesigned Form Section ===== */}
      <section className={styles.formSection}>
        <div className={styles.imageContainer}>
          <Image src={bottleImg} alt="Contact" className={styles.image} />
        </div>

        <div className={styles.formContainer}>
          <h2>Get In Touch</h2>
          <p>We’d love to hear from you. Fill out the form below and we’ll get back to you soon!</p>

          <form>
            <input type="text" placeholder="Your Name *" required />
            <input type="email" placeholder="Email Address *" required />
            <input type="tel" placeholder="Mobile *" required />
            <textarea placeholder="Additional Information"></textarea>
            <button type="submit" className={styles.submitBtn}>
              Submit
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Contact;
