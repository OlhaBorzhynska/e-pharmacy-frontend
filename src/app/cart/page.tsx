import ProtectedRoute from "@/components/ProtectedRoute/ProtectedRoute";

export default function CartPage() {
  return (
    <ProtectedRoute>
      <main>Cart Page</main>
    </ProtectedRoute>
  );
}
