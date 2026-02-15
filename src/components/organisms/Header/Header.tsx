"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Search, ShoppingBag, User } from "lucide-react";
import styles from "./Header.module.css";

const NAV_LINKS = [
  { href: "/brand", label: "BRAND" },
  { href: "/shop", label: "SHOP" },
  { href: "/library", label: "LIBRARY" },
  { href: "/journal", label: "JOURNAL" },
  { href: "/events", label: "EVENTS" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <button
          type="button"
          className={styles.menuBtn}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "메뉴 닫기" : "메뉴 열기"}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <Link href="/" className={styles.logo}>
          HELLENSTEIN
        </Link>

        <nav className={`${styles.nav} ${mobileOpen ? styles.navOpen : ""}`}>
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={styles.navLink}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.icons}>
          <Link href="/search" className={styles.iconLink} aria-label="검색">
            <Search size={20} strokeWidth={1.2} />
          </Link>
          <Link href="/cart" className={styles.iconLink} aria-label="장바구니">
            <ShoppingBag size={20} strokeWidth={1.2} />
          </Link>
          <Link href="/mypage" className={styles.iconLink} aria-label="마이페이지">
            <User size={20} strokeWidth={1.2} />
          </Link>
        </div>
      </div>
    </header>
  );
}
