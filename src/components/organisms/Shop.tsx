"use client";

import { useRef, useState } from "react";
import { ProductCard } from "../molecules/ProductCard";
import type { Product } from "../../data/products";
import { addToCart, countItems, setQuantity, type Cart } from "../../lib/cart";
import { useStored } from "../../lib/useStored";
import { CartDrawer } from "./CartDrawer";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { ProductGrid } from "./ProductGrid";
import styles from "./organisms.module.css";

const FILTERS = ["Tous", "Femme", "Homme", "Mixte", "Favoris"] as const;
const EMPTY_CART: Cart = {};
const NO_LIKES: string[] = [];
const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export function Shop({ products }: { products: Product[] }) {
  const [cart, setCart] = useStored<Cart>("rt-cart", EMPTY_CART);
  const [likes, setLikes] = useStored<string[]>("rt-likes", NO_LIKES);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("Tous");
  const [query, setQuery] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const timer = useRef<number>(undefined);

  const visible = products.filter((p) =>
    (filter === "Tous" || (filter === "Favoris" ? likes.includes(p.id) : p.gender === filter)) &&
    plain(`${p.brand} ${p.name} ${p.family}`).includes(plain(query.trim())));

  const add = (product: Product) => {
    setCart((current) => addToCart(current, product.id));
    setNotice(`${product.name} ajouté au panier`);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setNotice(""), 2500);
  };

  return (
    <>
      <Header count={countItems(Object.fromEntries(Object.entries(cart).filter(([id]) => products.some((p) => p.id === id))))} onCart={() => setCartOpen(true)}
        onSearch={() => { searchRef.current?.scrollIntoView({ block: "center" }); searchRef.current?.focus({ preventScroll: true }); }} />
      <main>
        <Hero featured={products.slice(0, 3)} />
        <section className={styles.collection} id="collection">
          <div className={styles.sectionHead}>
            <h2>La collection</h2>
            <input ref={searchRef} type="search" className={styles.search} value={query} onChange={(e) => setQuery(e.target.value)}
              placeholder="Chercher un parfum ou une marque" aria-label="Chercher un parfum ou une marque" />
          </div>
          <div className={styles.filters} role="group" aria-label="Filtrer les parfums">
            {FILTERS.map((name) => (
              <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}</button>
            ))}
          </div>
          {visible.length === 0 && <p className={styles.empty}>Aucun parfum ici. Choisissez « Tous » ou effacez la recherche.</p>}
          <ProductGrid>
            {visible.map((p) => (
              <ProductCard key={p.id} product={p} liked={likes.includes(p.id)} onAdd={() => add(p)}
                onLike={() => setLikes((list) => list.includes(p.id) ? list.filter((id) => id !== p.id) : [...list, p.id])} />
            ))}
          </ProductGrid>
        </section>
        <section className={styles.story} id="story">
          <blockquote>Chaque fragrance raconte une destination, chaque sillage devient une signature.</blockquote>
          <p>RT Business</p>
        </section>
      </main>
      <footer className={styles.footer}>
        <a href="#">RT Business</a>
        <p>Boutique de parfums</p>
        <p>© 2026</p>
      </footer>
      <p className={`${styles.toast} ${notice ? styles.toastOn : ""}`} role="status">{notice}</p>
      <CartDrawer open={cartOpen} cart={cart} products={products} onClose={() => setCartOpen(false)}
        onChange={(id, q) => setCart((current) => setQuantity(current, id, q))} />
    </>
  );
}
