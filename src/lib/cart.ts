export type Cart = Record<string, number>;

export function setQuantity(cart: Cart, id: string, quantity: number): Cart {
  const next = { ...cart };
  if (quantity <= 0) delete next[id];
  else next[id] = Math.min(quantity, 99);
  return next;
}

export const addToCart = (cart: Cart, id: string) => setQuantity(cart, id, (cart[id] ?? 0) + 1);

export const countItems = (cart: Cart) => Object.values(cart).reduce((sum, q) => sum + q, 0);

export const cartTotal = (cart: Cart, products: { id: string; price: number }[]) =>
  products.reduce((sum, p) => sum + p.price * (cart[p.id] ?? 0), 0);

export const formatPrice = (value: number) => `${value.toLocaleString("fr-FR")} FCFA`;
