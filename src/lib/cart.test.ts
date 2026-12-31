import { describe, expect, it } from "vitest";
import { addToCart, cartTotal, countItems, setQuantity } from "./cart";

const products = [{ id: "a", price: 50000 }, { id: "b", price: 75000 }];

describe("panier", () => {
  it("ajoute et compte les articles", () => {
    const cart = addToCart(addToCart(addToCart({}, "a"), "a"), "b");
    expect(countItems(cart)).toBe(3);
    expect(cartTotal(cart, products)).toBe(175000);
  });
  it("retire un article quand la quantité tombe à 0", () => {
    expect(setQuantity({ a: 1 }, "a", 0)).toEqual({});
  });
});
