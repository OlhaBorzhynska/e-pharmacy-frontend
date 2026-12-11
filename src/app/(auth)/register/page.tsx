import type { Metadata } from "next";
import RegisterPage from "./RegisterPage";

export const metadata: Metadata = {
  title: "Register",
  description:
    "Create your E-Pharmacy account to access healthcare products and manage your orders.",
};

export default function Page() {
  return <RegisterPage />;
}
