"use client";

import React, { useState } from "react";
import Navbar from "../../components/layout/navbar"; 
import Footer from "../../components/layout/footer"; 
import styles from "../../styles/contact.module.css";
import bottleImg from "../../../public/herosection.png";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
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
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setStatus("");

  try {
    const form = new FormData();
    form.append("name", formData.name);
    form.append("email", formData.email);
    form.append("phone", formData.phone);
    form.append("message", formData.message);

    const response = await fetch(
      "https://script.google.com/macros/s/AKfycbxjcQWQfbQRoFaw-GCDao74N2EPnHDcRxpYCdCFZbZyWFb9h8TlKREWaNw233vAHaPp/exec",
      {
        method: "POST",
        body: form,
        mode: "no-cors", // Important for Google Script
      }
    );

    // Since no-cors response cannot be read, just assume success
    setStatus("Form submitted successfully!");
    setFormData({ name: "", email: "", phone: "", message: "" });
  } catch (err) {
    setStatus("Error: " + err.message);
  }

  setLoading(false);
};
  

  return (
    <>
      <Navbar />

      <div className={styles.contactPage}>
        {/* ===== Banner ===== */}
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

        {/* ===== Form Section ===== */}
        <section
          className={styles.formSection}
          style={{
            position: "relative",
            backgroundImage: `url(${bannerBg.src})`,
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

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Your Name *"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address *"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Mobile *"
                value={formData.phone}
                onChange={handleChange}
                required
              />
              <textarea
                name="message"
                placeholder="Additional Information"
                value={formData.message}
                onChange={handleChange}
              />
              <button type="submit" className={styles.submitBtn} disabled={loading}>
                {loading ? "Submitting..." : "Submit"}
              </button>
              {status && <p className={styles.statusMessage}>{status}</p>}
            </form>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
};

export default Contact;
