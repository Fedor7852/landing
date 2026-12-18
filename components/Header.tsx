"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import { ArrowUpRightIcon } from "./icons";
import styles from "./Header.module.css";

const links = [
  { href: "#product", label: "Продукт" },
  { href: "#features", label: "Возможности" },
  { href: "#reviews", label: "Отзывы" },
  { href: "#contact", label: "Контакты" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link
          href="/"
          className={styles.logo}
          aria-label="Aurora — на главную"
          onClick={() => setOpen(false)}
        >
          <Logo />
        </Link>

        <nav className={styles.nav} aria-label="Основная навигация">
          {links.map((link) => (
            <a key={link.href} href={link.href} className={styles.link}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <a href="#contact" className={styles.cta}>
            Начать работу
            <ArrowUpRightIcon />
          </a>
          <button
            type="button"
            className={styles.burger}
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span
              className={open ? styles.burgerLineOpen : styles.burgerLine}
            />
            <span
              className={open ? styles.burgerLineOpen : styles.burgerLine}
            />
          </button>
        </div>
      </div>

      {open && (
        <div className={styles.mobileWrap}>
          <nav
            id="mobile-menu"
            className={styles.mobileNav}
            aria-label="Мобильная навигация"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={styles.mobileLink}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className={styles.mobileCta}
              onClick={() => setOpen(false)}
            >
              Начать работу
              <ArrowUpRightIcon />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
