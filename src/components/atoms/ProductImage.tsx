import Image from "next/image";
import type { Product } from "../../data/products";
import styles from "./atoms.module.css";

export function ProductImage({ product, sizes, priority }: { product: Product; sizes: string; priority?: boolean }) {
  if (product.image) {
    return <Image src={product.image} alt={`${product.brand} ${product.name}`} fill sizes={sizes} loading={priority ? "eager" : "lazy"} className={styles.photo} />;
  }
  return (
    <div className={styles.placeholder} role="img" aria-label={`${product.brand} ${product.name}, photo à venir`}>
      <svg viewBox="0 0 60 90" aria-hidden="true">
        <path d="M22 4h16v16H22zM26 20h8v8h-8zM8 36q0-8 8-8h28q8 0 8 8v42q0 8-8 8H16q-8 0-8-8z" />
      </svg>
      <small>Photo à venir</small>
    </div>
  );
}
