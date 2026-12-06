import CategoriesShop from "../Components/Shop/CategoriesShop";
import SEO from "../Components/SEO/SEO.jsx";

const Categories = () => {
  return (
    <>
      <SEO
        title="Technology Product Categories"
        description="Explore NEXORA product categories, including laptops, smartphones, headphones, and smartwatches. Find technology products that match your needs."
        canonical="/categories"
      />

      <main className="min-h-screen bg-white dark:bg-zinc-950">
        <CategoriesShop />
      </main>
    </>
  );
};

export default Categories