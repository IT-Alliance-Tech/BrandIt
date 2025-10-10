"use client";

import React from "react";
import { FaPhoneAlt, FaEnvelope, FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";
import Logo from "../../../public/logo.png";
import styles from "../../styles/footer.module.css";

const Footer = () => {
  const footerLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Products", href: "/products" },
    { name: "Why Choose Us", href: "/whyChooseUs" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        {/* Logo */}
        <div className={styles.footerLogo}>
          <Image src={Logo} alt="Brand Logo" width={150} height={80} />
          <p className={styles.tagline}>Packaged Drinking Water with Memories</p>
        </div>

        {/* Quick Links */}
        <div className={styles.footerLinks}>
          <h3>Quick Links</h3>
          <ul>
            {footerLinks.map((link, index) => (
              <li key={index}>
                <Link href={link.href}>{link.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className={styles.footerContact}>
          <h3>Contact</h3>
          <p>
            <a href="tel:+919901013655" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <FaPhoneAlt /> +91 99010 13655
            </a>
          </p>
          <p>
            <a href="mailto:branditprakruthiminerals@gmail.com" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <FaEnvelope /> branditprakruthiminerals@gmail.com
            </a>
          </p>
          <div className={styles.socialIcons}>
            <a href="#"><FaFacebook /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaLinkedin /></a>
          </div>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <p>© {new Date().getFullYear()} BrandIT. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
