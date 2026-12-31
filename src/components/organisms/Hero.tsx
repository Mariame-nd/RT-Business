import type { Product } from "../../data/products";
import { ProductImage } from "../atoms/ProductImage";
import styles from "./organisms.module.css";

export function Hero({ featured }: { featured: Product[] }) {
  return (
    <section className={styles.hero}>
      <div className={styles.heroCopy}>
        <h1>Les grands parfums, à portée de main</h1>
        <p>Chanel, Dior, Yves Saint Laurent, Guerlain et d’autres maisons. Prix affichés en francs CFA.</p>
        <a href="#collection" className={styles.cta}>Voir la collection</a>
      </div>
      <div className={styles.arches}>
        {featured.map((product) => (
          <div key={product.id} className={styles.arch}>
            <ProductImage product={product} sizes="(max-width: 700px) 33vw, 18vw" priority />
          </div>
        ))}
      </div>
    </section>
  );
}
