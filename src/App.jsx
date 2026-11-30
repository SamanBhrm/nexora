import {BrowserRouter,Route,Routes,useLocation} from "react-router-dom";
import Home from "./Page/Home.jsx";
import Shop from "./Page/Shop.jsx";
import Categories from "./Page/Categories.jsx";
import Wishlist from "./Page/Wishlist.jsx";
import Cart from "./Page/Cart.jsx";
import ProductDetails from "./Page/ProductDetails.jsx";
import Footer from "./Components/Footer.jsx";
import Navbar from "./Components/Navbar.jsx";
import Login from "./Page/Login.jsx";
import Register from "./Page/Register.jsx";

function AppContent() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/product/:id"element={<ProductDetails />}/>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>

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