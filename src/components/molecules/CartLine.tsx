import { ProductImage } from "../atoms/ProductImage";
import type { Product } from "../../data/products";
import { formatPrice } from "../../lib/cart";
import styles from "./molecules.module.css";

export function CartLine({ product, quantity, onChange }: { product: Product; quantity: number; onChange: (q: number) => void }) {
  return (
    <li className={styles.line}>
      <div className={styles.thumb}><ProductImage product={product} sizes="72px" /></div>
      <div>
        <strong>{product.name}</strong>
        <p className={styles.meta}>{product.brand}</p>
        <div className={styles.stepper}>
          <button type="button" aria-label={`Diminuer ${product.name}`} onClick={() => onChange(quantity - 1)}>−</button>
          <span>{quantity}</span>
          <button type="button" aria-label={`Augmenter ${product.name}`} onClick={() => onChange(quantity + 1)}>+</button>
        </div>
      </div>
      <div className={styles.lineEnd}>
        <strong>{formatPrice(product.price * quantity)}</strong>
        <button type="button" onClick={() => onChange(0)}>Retirer</button>
      </div>
    </li>
  );
}
