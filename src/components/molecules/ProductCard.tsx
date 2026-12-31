import { Button } from "../atoms/Button";
import { Icon } from "../atoms/Icon";
import { ProductImage } from "../atoms/ProductImage";
import type { Product } from "../../data/products";
import { formatPrice } from "../../lib/cart";
import styles from "./molecules.module.css";

type Props = { product: Product; liked: boolean; onLike: () => void; onAdd: () => void };

export function ProductCard({ product, liked, onLike, onAdd }: Props) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <ProductImage product={product} sizes="(max-width: 700px) 80vw, 31vw" />
        <button type="button" className={`${styles.like} ${liked ? styles.liked : ""}`} aria-pressed={liked}
          aria-label={`Favori : ${product.name}`} onClick={onLike}>
          <Icon name="heart" />
        </button>
      </div>
      <p className={styles.brand}>{product.brand}</p>
      <h3>{product.name}</h3>
      <p className={styles.meta}>{product.family}<br />{product.format}</p>
      <div className={styles.buy}>
        <p className={styles.price}>{formatPrice(product.price)}</p>
        <Button onClick={onAdd}>Ajouter au panier</Button>
      </div>
    </article>
  );
}
