import type { Metadata } from "next";
import MedicineStorePage from "./MedicineStorePage";

export const metadata: Metadata = {
  title: "Pharmacy Stores",
  description:
    "Find E-Pharmacy stores near you. Explore store locations, addresses, contact details and opening status.",
};

export default function Page() {
  return <MedicineStorePage />;
}
