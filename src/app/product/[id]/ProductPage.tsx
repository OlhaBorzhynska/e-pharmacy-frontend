"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getProductById } from "@/services/products/productsApi";
import type { ProductDetailsResponse } from "@/types/product";
import type { UpdateCartItem } from "@/types/cart";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { updateCartItems } from "@/redux/slices/cartSlice";
import Image from "next/image";
import ProductTabs from "@/components/ProductTabs/ProductTabs";
import Modal from "@/components/Modal/Modal";
import AuthModal from "@/components/AuthModal/AuthModal";
import Loader from "@/components/Loader/Loader";

import css from "./ProductPage.module.css";

interface ProductPageProps {
  id: string;
}

export default function ProductPage({ id }: ProductPageProps) {
  const dispatch = useAppDispatch();

  const { isAuthenticated, isInitialized } = useAppSelector(
    (state) => state.auth,
  );

  const { items: cartItems, isLoading: isCartLoading } = useAppSelector(
    (state) => state.cart,
  );

  const [productData, setProductData] = useState<
    ProductDetailsResponse["data"] | null
  >(null);

  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  useEffect(() => {
    let isActive = true;

    const fetchProduct = async () => {
      try {
        setIsLoading(true);
        setError(null);
        setQuantity(1);

        const response = await getProductById(id);

        if (!isActive) return;

        setProductData(response.data);
      } catch (error) {
        if (!isActive) return;

        setError(
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
        );
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    fetchProduct();

    return () => {
      isActive = false;
    };
  }, [id]);

  const handleDecreaseQuantity = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const handleIncreaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleCloseAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const handleAddToCart = async () => {
    if (!isInitialized || isCartLoading || !productData) return;

    if (!isAuthenticated) {
      setIsAuthModalOpen(true);
      return;
    }

    const { product } = productData;

    const existingItem = cartItems.find(
      (item) => item.product._id === product._id,
    );

    const updatedItems: UpdateCartItem[] = existingItem
      ? cartItems.map((item) => ({
          product: item.product._id,
          quantity:
            item.product._id === product._id
              ? item.quantity + quantity
              : item.quantity,
        }))
      : [
          ...cartItems.map((item) => ({
            product: item.product._id,
            quantity: item.quantity,
          })),
          {
            product: product._id,
            quantity,
          },
        ];

    try {
      await dispatch(updateCartItems(updatedItems)).unwrap();

      toast.success("Product added to cart");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to add product to cart. Please try again.",
      );
    }
  };

  if (isLoading) {
    return (
      <main className={css.page}>
        <div className={css.loaderWrapper}>
          <Loader size="large" color="green" />
        </div>
      </main>
    );
  }

  if (error || !productData) {
    return (
      <main className={css.page}>
        <p className="statusMessage">{error || "Product not found."}</p>
      </main>
    );
  }

  const { product } = productData;

  return (
    <main className={css.page}>
      <div className="container">
        <div className={css.productLayout}>
          <section className={css.productOverview}>
            <div className={css.imageWrapper}>
              <Image
                className={css.image}
                src={product.photo}
                alt={product.name}
                fill
                sizes="(min-width: 1440px) 364px, (min-width: 768px) 364px, 335px"
              />
            </div>

            <div className={css.productInfo}>
              <div className={css.productDetails}>
                <div className={css.productHeading}>
                  <h1 className={css.productName}>{product.name}</h1>

                  {product.brand && (
                    <p className={css.brand}>Brand: {product.brand}</p>
                  )}
                </div>

                <p className={css.price}>₴{product.price}</p>
              </div>

              <div className={css.purchaseControls}>
                <div className={css.quantityControl}>
                  <button
                    className={css.quantityButton}
                    type="button"
                    onClick={handleIncreaseQuantity}
                    aria-label="Increase quantity"
                  >
                    <svg width="20" height="20" aria-hidden="true">
                      <use href="/icons/sprite.svg#icon-plus" />
                    </svg>
                  </button>

                  <span className={css.quantity}>{quantity}</span>

                  <button
                    className={css.quantityButton}
                    type="button"
                    onClick={handleDecreaseQuantity}
                    disabled={quantity === 1}
                    aria-label="Decrease quantity"
                  >
                    <svg width="20" height="20" aria-hidden="true">
                      <use href="/icons/sprite.svg#icon-minus" />
                    </svg>
                  </button>
                </div>

                <button
                  className={css.addToCartButton}
                  type="button"
                  onClick={handleAddToCart}
                  disabled={!isInitialized || isCartLoading}
                >
                  {isCartLoading ? (
                    <Loader size="small" color="white" />
                  ) : (
                    "Add to cart"
                  )}
                </button>
              </div>
            </div>
          </section>

          <ProductTabs
            productId={product._id}
            description={product.description}
          />
        </div>
      </div>

      <Modal isOpen={isAuthModalOpen} onClose={handleCloseAuthModal}>
        <AuthModal onClose={handleCloseAuthModal} />
      </Modal>
    </main>
  );
}
