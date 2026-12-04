import AddPharmacySection from "@/components/AddPharmacySection/AddPharmacySection";
import Hero from "@/components/Hero/Hero";
import PromoSection from "@/components/PromoSection/PromoSection";
import ReviewsSection from "@/components/ReviewsSection/ReviewsSection";

export default function Home() {
  return (
    <main>
      <Hero />
      <PromoSection />
      <AddPharmacySection />
      <ReviewsSection />
    </main>
  );
}
