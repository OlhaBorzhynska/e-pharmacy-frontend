import type { Metadata } from "next";
import LoginPage from "./LoginPage";

export const metadata: Metadata = {
  title: "Login",
  description:
    "Log in to your E-Pharmacy account to manage your shopping cart and orders.",
};

export default function Page() {
  return <LoginPage />;
}
