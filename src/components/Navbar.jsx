import { useState } from "react";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <div className={styles.navbarContainer}>
        {/* Logo */}
        <div className={styles.logo}>
          Dev<span>Studio</span>
        </div>

        {/* Hamburger */}
        <div
          className={styles.menuIcon}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </div>

        {/* Links */}
        <ul
          className={`${styles.navLinks} ${menuOpen ? styles.open : ""}`}
        >
          <li><a href="#services">Services</a></li>
          <li><a href="#work">Our Work</a></li>
          <li><a href="#about">About</a></li>
          <li>
            <a href="#contact" className={styles.cta}>
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
