import HeroSection from "@/components/home/HeroSection";
import PopularItems from "@/components/home/PopularItems";
import EventsSection from "@/components/home/EventsSection";
import ReserveModal from "@/components/home/ReserveModal";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PopularItems />
      <EventsSection />

      {/* Floating reserve button — fixed bottom-right */}
      <div className="fixed bottom-6 right-6 z-40 md:bottom-8 md:right-8">
        <ReserveModal
          triggerLabel="Reserve a Table"
          triggerVariant="primary"
        />
      </div>
    </>
  );
}
