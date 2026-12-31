import { existsSync } from "node:fs";
import { join } from "node:path";
import { Shop } from "../components/organisms/Shop";
import { products } from "../data/products";

// Une photo nommée public/perfumes/<id>.jpg est prise automatiquement.
function withPhotos() {
  return products.map((product) => {
    const own = `${product.id}.jpg`;
    const file = existsSync(join(process.cwd(), "public", "perfumes", own)) ? own : product.image;
    return { ...product, image: file ? `/perfumes/${file}` : undefined };
  });
}

export default function Home() {
  // Les parfums avec photo passent en premier.
  const list = withPhotos().sort((a, b) => Number(!a.image) - Number(!b.image));
  return <Shop products={list} />;
}
