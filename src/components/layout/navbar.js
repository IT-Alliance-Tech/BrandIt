"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "../../styles/navbar.module.css";
import logo from "../../../public/logo.png";

export default function Navbar() {
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Products", href: "/products" },
    { name: "Why Choose Us", href: "/whyChooseUs" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className={styles.navbar}>
      {/* Logo Section */}
      <div className={styles.logoContainer}>
        <Link href="/">
          <Image
            src={logo}
            alt="BrandIt Logo"
            width={250}   // Increased width
            height={110}  // Increased height
            className={styles.logo}
            priority
          />
        </Link>
      </div>

      {/* Navigation Links */}
      <ul className={styles.navLinks}>
        {navLinks.map((link, index) => (
          <li key={index} className={styles.navItem}>
            <Link href={link.href} className={styles.navLink}>
              {link.name}
              <span className={styles.underline}></span>
            </Link>
            {index < navLinks.length - 1 && <span className={styles.separator}>|</span>}
          </li>
        ))}
      </ul>
    </nav>
  );
}
