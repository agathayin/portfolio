"use client";
import { useMemo, useState, useSyncExternalStore } from "react";
import { CartItem, ProductItem } from "./interface";
import "./style.scss";
import data from "@/app/product-list-with-cart/data.json";
import Cart from "./components/Cart";
import OrderModal from "./components/OrderModal";
import Products from "./components/Products";
import { cartStore } from "./cartStore";

const catalog: ProductItem[] = data;

export default function Page() {
  const cart = useSyncExternalStore(cartStore.subscribe, cartStore.getSnapshot, cartStore.getServerSnapshot);
  const [isConfirmed, setIsConfirmed] = useState<boolean>(false);

  // Each product's quantity in the cart is derived from the cart itself.
  const products = useMemo(
    () => catalog.map((p) => ({ ...p, addedQty: cart.find((c) => c.name === p.name)?.qty ?? 0 })),
    [cart]
  );

  const onAddProduct = (product: ProductItem | CartItem, qty: number) => {
    if (!product || !product.name || !qty) return;
    const existing = cart.find((el) => el.name === product.name);
    let newCart: CartItem[];
    if (existing) {
      newCart = cart.map((el) => (el.name === product.name ? { ...el, qty: el.qty + qty } : el));
    } else if (qty > 0 && "image" in product) {
      newCart = [...cart, { name: product.name, price: product.price, qty, thumbnail: product.image.thumbnail }];
    } else {
      return;
    }
    cartStore.set(newCart.filter((el) => el.qty > 0));
  };

  const startNewOrder = () => {
    setIsConfirmed(false);
    cartStore.set([]);
  };

  return (
    <main className="m-5">
      <div className="flex flex-wrap justify-between">
        <Products products={products} onChange={onAddProduct} />
        <Cart cart={cart} onChange={onAddProduct} onSubmit={() => setIsConfirmed(true)} />
        <OrderModal cart={cart} isShown={isConfirmed} onSubmit={startNewOrder} />
      </div>
    </main>
  );
}
