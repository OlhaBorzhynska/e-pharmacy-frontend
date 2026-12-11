"use client";

import Link from "next/link";
import type { Product } from "@/types/product";
import Image from "next/image";
import css from "./MedicineList.module.css";
import Loader from "@/components/Loader/Loader";

interface MedicineListProps {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  isInitialized: boolean;
  isCartLoading: boolean;
  onAddToCart: (product: Product) => void;
}

export default function MedicineList({
  products,
  isLoading,
  error,
  isInitialized,
  isCartLoading,
  onAddToCart,
}: MedicineListProps) {
  if (isLoading) {
    return (
      <div className={css.loaderWrapper}>
        <Loader size="large" color="green" />
      </div>
    );
  }

  if (error) {
    return <p className="statusMessage">{error}</p>;
  }

  if (products.length === 0) {
    return <p className="statusMessage">Nothing was found for your request</p>;
  }

  return (
    <ul className={css.productsList}>
      {products.map((product) => (
        <li key={product._id} className={css.productCard}>
          <div className={css.imageWrapper}>
            <Image
              src={product.photo}
              alt={product.name}
              className={css.productImage}
              fill
              sizes="(min-width: 1440px) 280px, (min-width: 768px) 226px, 335px"
            />
          </div>

          <div className={css.productInfo}>
            <div className={css.productText}>
              <div>
                <h2 className={css.productName}>{product.name}</h2>
                <p className={css.productBrand}>{product.brand}</p>
              </div>

              <p className={css.productPrice}>${product.price.toFixed(2)}</p>
            </div>

            <div className={css.productBtns}>
              <button
                className={css.addToCartButton}
                type="button"
                onClick={() => onAddToCart(product)}
                disabled={!isInitialized || isCartLoading}
              >
                Add to cart
              </button>

              <Link
                className={css.detailsButton}
                href={`/product/${product._id}`}
              >
                Details
              </Link>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
