import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ChefsSection from "@/components/ChefsSection";
import OurStory from "@/components/OurStory";
import FoodMenu from "@/components/FoodMenu";
import SignatureCocktails from "@/components/SignatureCocktails";
import DeconstructedDishes from "@/components/DeconstructedDishes";
import Crossover from "@/components/Crossover";
import Legacy from "@/components/Legacy";
import AtHome from "@/components/AtHome";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-brand-black">
      <Navbar />
      <Hero />
      <ChefsSection />
      <OurStory />
      <Crossover />
      <DeconstructedDishes />
      <FoodMenu />
      <SignatureCocktails />
      <Legacy />
      <AtHome />
      <Footer />
    </main>
  );
}
