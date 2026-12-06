import CartHeader from "../Components/Cart/CartHeader";
import CartContent from "../Components/Cart/CartContent";
import SEO from "../Components/SEO/SEO.jsx";

const Cart = () => {
  return (
    <>
      <SEO
        title="Shopping Cart"
        description="Review your shopping cart and manage your selected technology products at NEXORA."
        canonical="/cart"
        noIndex={true}
      />

      <main className="min-h-screen bg-white dark:bg-zinc-950 transition-colors">
        <CartHeader />
        <CartContent />
      </main>
    </>
  );
};

export default Cart;
