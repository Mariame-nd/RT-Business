"use client";

import { useEffect, useRef } from "react";
import { Icon } from "../atoms/Icon";
import { CartLine } from "../molecules/CartLine";
import type { Product } from "../../data/products";
import { cartTotal, formatPrice, type Cart } from "../../lib/cart";
import styles from "./organisms.module.css";

// Votre numéro WhatsApp, ex. "221771234567". Vide : le client choisit le contact.
const WHATSAPP = "";

type Props = { open: boolean; cart: Cart; products: Product[]; onClose: () => void; onChange: (id: string, q: number) => void };

export function CartDrawer({ open, cart, products, onClose, onChange }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const items = products.filter((product) => cart[product.id]);
  const total = cartTotal(cart, products);

  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog?.open) dialog?.showModal();
    if (!open && dialog?.open) dialog.close();
  }, [open]);

  const message = ["Bonjour RT Business, je voudrais commander :",
    ...items.map((p) => `- ${cart[p.id]} x ${p.brand} ${p.name} (${p.format}) : ${formatPrice(p.price * cart[p.id])}`),
    `Total : ${formatPrice(total)}`].join("\n");

  return (
    <dialog ref={ref} className={styles.drawer} aria-label="Votre panier" onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}>
      <div className={styles.drawerInner}>
        <div className={styles.drawerHead}>
          <h2>Votre panier</h2>
          <button type="button" aria-label="Fermer le panier" onClick={onClose}><Icon name="close" width={22} /></button>
        </div>
        {items.length === 0 ? (
          <p className={styles.empty}>Votre panier est vide. Ajoutez un parfum depuis la collection.</p>
        ) : (
          <ul>
            {items.map((p) => <CartLine key={p.id} product={p} quantity={cart[p.id]} onChange={(q) => onChange(p.id, q)} />)}
          </ul>
        )}
        <div className={styles.total}><span>Total</span><strong>{formatPrice(total)}</strong></div>
        {items.length > 0 && (
          <a className={styles.cta} target="_blank" rel="noopener noreferrer"
            href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`}>Commander sur WhatsApp</a>
        )}
      </div>
    </dialog>
  );
}
