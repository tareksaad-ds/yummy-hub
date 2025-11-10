"use client";

import Image from "next/image";
import styles from "./Header.module.css";
import Link from "next/link";

const Header = () => {
  return (
    <header className={styles.mainHeader}>
      <nav className={styles.navContainer}>
        <div className={styles.navLogo}>
          <Image
            src="/yummy-hub.png"
            alt="Yummy Hub Logo"
            width={100}
            height={100}
          />
          <div className={styles.navLinks}>
            <Link href="/">Home</Link>
            <Link href="/recipes">Discover Recipes</Link>
          </div>
        </div>
        <div className={styles.navSearch}>
          <input type="text" placeholder="Search" />
        </div>
      </nav>
    </header>
  );
};

export default Header;
