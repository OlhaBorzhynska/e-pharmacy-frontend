import type { Metadata } from "next";
import MedicinePage from "./MedicinePage";

export const metadata: Metadata = {
  title: "Medicines",
  description:
    "Explore a wide range of medicines and healthcare products at E-Pharmacy. Find the products you need and order them online.",
};

export default function Page() {
  return <MedicinePage />;
}
