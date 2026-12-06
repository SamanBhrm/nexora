
import ShopSection from "../Components/Shop/ShopSection.jsx";
import SEO from "../Components/SEO/SEO.jsx";

const Shop = () => {
  return (
    <>
      <SEO
        title="Shop Technology Products"
        description="Browse the NEXORA technology store and discover laptops, smartphones, headphones, and smartwatches. Explore our latest products."
        canonical="/shop"
      />

      <main className="min-h-screen bg-white dark:bg-zinc-950">
        <ShopSection />
      </main>
    </>
  );
};

export default Shop;
