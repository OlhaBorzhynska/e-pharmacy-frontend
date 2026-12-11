"use client";

import toast from "react-hot-toast";
import Image from "next/image";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { updateCartItems } from "@/redux/slices/cartSlice";
import Loader from "@/components/Loader/Loader";
import css from "./CartProducts.module.css";

export default function CartProducts() {
  const dispatch = useAppDispatch();

  const items = useAppSelector((state) => state.cart.items);
  const isLoading = useAppSelector((state) => state.cart.isLoading);

  const handleQuantityChange = async (productId: string, quantity: number) => {
    const updatedItems = items.map((item) => ({
      product: item.product._id,
      quantity: item.product._id === productId ? quantity : item.quantity,
    }));

    try {
      await dispatch(updateCartItems(updatedItems)).unwrap();
    } catch {
      toast.error("Failed to update cart. Please try again.");
    }
  };

  const handleRemove = async (productId: string) => {
    const updatedItems = items
      .filter((item) => item.product._id !== productId)
      .map((item) => ({
        product: item.product._id,
        quantity: item.quantity,
      }));

    try {
      await dispatch(updateCartItems(updatedItems)).unwrap();
      toast.success("Product removed from cart");
    } catch {
      toast.error("Failed to remove product. Please try again.");
    }
  };

  if (items.length === 0) {
    return <p className="statusMessage">Your cart is empty.</p>;
  }

  return (
    <section className={css.cart}>
      <ul className={css.list}>
        {items.map(({ product, quantity }) => (
          <li key={product._id} className={css.item}>
            <article className={css.product}>
              <div className={css.imageWrapper}>
                <Image
                  className={css.image}
                  src={product.photo}
                  alt={product.name}
                  fill
                  sizes="(max-width: 360px) 68px, 76px"
                />
              </div>

              <div className={css.details}>
                <div className={css.textWrapper}>
                  <div className={css.nameBrandWrapper}>
                    <h3 className={css.name}>{product.name}</h3>

                    {product.brand && (
                      <p className={css.brand}>{product.brand}</p>
                    )}
                  </div>

                  <p className={css.price}>
                    ${(product.price * quantity).toFixed(2)}
                  </p>
                </div>

                <div className={css.actions}>
                  <div className={css.quantity}>
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${product.name}`}
                      disabled={isLoading}
                      onClick={() =>
                        handleQuantityChange(product._id, quantity + 1)
                      }
                    >
                      <svg width="18" height="18" aria-hidden="true">
                        <use href="/icons/sprite.svg#icon-plus" />
                      </svg>
                    </button>

                    <span>{quantity}</span>

                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${product.name}`}
                      disabled={isLoading || quantity <= 1}
                      onClick={() =>
                        handleQuantityChange(product._id, quantity - 1)
                      }
                    >
                      <svg width="18" height="18" aria-hidden="true">
                        <use href="/icons/sprite.svg#icon-minus" />
                      </svg>
                    </button>
                  </div>

                  <button
                    className={css.remove}
                    type="button"
                    aria-label={`Remove ${product.name}`}
                    disabled={isLoading}
                    onClick={() => handleRemove(product._id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
