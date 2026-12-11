import type { Metadata } from "next";
import ProtectedRoute from "@/components/ProtectedRoute/ProtectedRoute";
import CheckoutForm from "@/components/CheckoutForm/CheckoutForm";
import CartProducts from "@/components/CartProducts/CartProducts";
import css from "./CartPage.module.css";

export const metadata: Metadata = {
  title: "Shopping Cart",
  description:
    "Review your selected healthcare products and complete your order at E-Pharmacy.",
};

export default function CartPage() {
  return (
    <ProtectedRoute>
      <main className={css.page}>
        <div className="container">
          <h1 className={css.title}>Cart</h1>

          <div className={css.cartContainer}>
            <CheckoutForm />
            <CartProducts />
          </div>
        </div>
      </main>
    </ProtectedRoute>
  );
}
