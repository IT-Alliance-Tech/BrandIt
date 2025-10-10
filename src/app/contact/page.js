"use client";

import React from "react";
import Navbar from "../../components/layout/navbar"; // ✅ Navbar
import Footer from "../../components/layout/footer"; // ✅ Footer
import styles from "../../styles/contact.module.css";
import bottleImg from "../../../public/herosection.png";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

// ✅ Same background image as Products banner
import bannerBg from "../../../public/background.png";

const contactInfo = [
  { icon: <FaPhoneAlt />, title: "Phone Number", detail: "+91 9900135655" },
  { icon: <FaEnvelope />, title: "E-mail", detail: "branditprakruthiminerals@gmail.com" },
  {
    icon: <FaMapMarkerAlt />,
    title: "Address",
    detail: "Sy.No.27, Maragondanahalli, Near Diamond PU College Bidarahalli Hubli, KR Puram Post.",
  },
];

const Contact = () => {
  return (
    <>
      <Navbar />

      <div className={styles.contactPage}>
        {/* ===== BANNER SECTION ===== */}
        <section
          className={styles.bannerSection}
          style={{
            position: "relative",
            backgroundImage: `url(${bannerBg.src})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            minHeight: "300px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            color: "#fff",
          }}
        >
          {/* subtle overlay like Products banner */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: "rgba(255,255,255,0.05)",
              zIndex: 0,
            }}
          />
          <h1 style={{ position: "relative", zIndex: 1 }}>Contact Us</h1>
        </section>

        {/* ===== INFO SECTION ===== */}
        <section className={styles.infoSection}>
          {contactInfo.map((item, index) => (
            <div key={index} className={styles.infoCard}>
              <div className={styles.icon}>{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </div>
          ))}
        </section>

        {/* ===== FORM SECTION WITH BACKGROUND IMAGE ===== */}
        <section
          className={styles.formSection}
          style={{
            position: "relative",
            backgroundImage: `url(${bannerBg.src})`, // same as banner
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            padding: "60px 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "40px",
          }}
        >
          {/* subtle overlay like banner */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: "rgba(255,255,255,0.05)",
              zIndex: 0,
            }}
          />

          <div className={styles.imageContainer} style={{ position: "relative", zIndex: 1 }}>
            <img src={bottleImg.src} alt="Contact" className={styles.image} />
          </div>

          <div className={styles.formContainer} style={{ position: "relative", zIndex: 1 }}>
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

      <Footer />
    </>
  );
};

export default Contact;
