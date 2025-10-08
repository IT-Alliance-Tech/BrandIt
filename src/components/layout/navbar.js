"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "../../styles/navbar.module.css";
import logo from "../../../public/heroSection.png"; // replace with your actual image

export default function Navbar() {
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About us", href: "/about" },
    { name: "Products", href: "/products" },
    { name: "Why choose us", href: "/why-choose-us" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className={styles.navbar}>
      <div className={styles.logoContainer}>
        <Image
          src={logo}
          alt="BrandIt Logo"
          width={130}
          height={60}
          className={styles.logo}
          priority
        />
      </div>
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
