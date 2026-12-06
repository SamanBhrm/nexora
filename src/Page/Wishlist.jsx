import WishlistProducts from "../Components/Wishlist/WishlistProducts";
import SEO from "../Components/SEO/SEO.jsx";

const Wishlist = () => {
  return (
    <>
      <SEO
        title="My Wishlist"
        description="View and manage your favorite technology products in your NEXORA wishlist."
        canonical="/wishlist"
        noIndex={true}
      />

      <main className="min-h-screen bg-white transition-colors dark:bg-zinc-950">
        <WishlistProducts />
      </main>
    </>
  );
};

export default Wishlist