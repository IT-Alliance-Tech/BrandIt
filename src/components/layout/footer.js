"use client";
import React from "react";
import { FaPhoneAlt, FaEnvelope, FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";
import Logo from "../../../public/herosection.png";
import styles from "../../styles/Footer.module.css";

const Footer = () => {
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
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/products">Products</Link></li>
            <li><Link href="/why-choose-us">Why Choose Us</Link></li>
            <li><Link href="/contact">Contact Us</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className={styles.footerContact}>
          <h3>Contact</h3>
          <p><FaPhoneAlt /> +91 99010 13655</p>
          <p><FaEnvelope /> branditprakruthiminerals@gmail.com</p>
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
