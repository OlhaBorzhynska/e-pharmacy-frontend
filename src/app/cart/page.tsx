import ProtectedRoute from "@/components/ProtectedRoute/ProtectedRoute";
import CheckoutForm from "@/components/CheckoutForm/CheckoutForm";
import CartProducts from "@/components/CartProducts/CartProducts";
import css from "./CartPage.module.css";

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
