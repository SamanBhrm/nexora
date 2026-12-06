import {BrowserRouter,Route,Routes,useLocation} from "react-router-dom";
import { lazy, Suspense } from "react";
import Home from "./Page/Home.jsx";
import Footer from "./Components/Footer.jsx";
import Navbar from "./Components/Navbar.jsx";
import ScrollToTop from "./Components/ScrollToTop.jsx";
const Shop = lazy(() => import("./Page/Shop.jsx"));
const Categories = lazy(() => import("./Page/Categories.jsx"));
const Wishlist = lazy(() => import("./Page/Wishlist.jsx"));
const Cart = lazy(() => import("./Page/Cart.jsx"));
const ProductDetails = lazy(() => import("./Page/ProductDetails.jsx"));
const Login = lazy(() => import("./Page/Login.jsx"));
const Register = lazy(() => import("./Page/Register.jsx"));

function AppContent() {
  const location = useLocation();

  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <>
      <ScrollToTop />

      <Navbar />

      <Suspense
        fallback={
          <main className="min-h-screen bg-white dark:bg-zinc-950" />
        }
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </Suspense>

      {!isAdmin && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App