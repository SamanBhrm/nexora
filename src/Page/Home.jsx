import CategoriesHome from "../Components/Home/CategoriesHome.jsx";
import Featuresproducts from "../Components/Home/Featuredproducts.jsx";
import HeroSection from "../Components/Home/HeroSection.jsx";
import NewArrivals from "../Components/Home/NewArrivals.jsx";
import SpecialOffers from "../Components/Home/SpecialOffers.jsx";
import SEO from "../Components/SEO/SEO.jsx";

const Home = () => {
  return (
    <>
      <SEO
        title="Shop Laptops, Smartphones & Technology"
        description="Discover the latest laptops, smartphones, headphones, and smartwatches at NEXORA. Explore modern technology and find the right products for your needs."
        canonical="/"
      />

      <main className="min-h-screen bg-white transition-colors dark:bg-zinc-950">
        <HeroSection />
        <CategoriesHome />
        <Featuresproducts />
        <SpecialOffers />
        <NewArrivals />
      </main>
    </>
  );
};

export default Home;
