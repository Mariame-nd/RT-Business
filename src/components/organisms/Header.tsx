"use client";

import { useState } from "react";
import { Icon } from "../atoms/Icon";
import styles from "./organisms.module.css";

type Props = { count: number; onSearch: () => void; onCart: () => void };

export function Header({ count, onSearch, onCart }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <button className={styles.menu} type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <Icon name={open ? "close" : "menu"} />
      </button>
      <nav className={`${styles.nav} ${open ? styles.navOpen : ""}`} aria-label="Navigation principale" onClick={() => setOpen(false)}>
        <a href="#collection">Collection</a>
        <a href="#story">Notre univers</a>
      </nav>
      <a className={styles.logo} href="#" aria-label="RT Business, accueil">RT Business</a>
      <div className={styles.actions}>
        <button type="button" aria-label="Rechercher un parfum" onClick={onSearch}><Icon name="search" /></button>
        <button type="button" aria-label={`Ouvrir le panier, ${count} article(s)`} className={styles.bag} onClick={onCart}>
          <Icon name="bag" />
          {count > 0 && <span>{count}</span>}
        </button>
      </div>
    </header>
  );
}
