
import { createContext, useEffect, useState } from "react";
import { getStoreData } from "../Services/productService";
import { getCurrentUser } from "../Services/authService";

export const ProductContext = createContext();

const getUserWishlist = (user) => {
  if (!user) return [];

  try {
    return JSON.parse(
      localStorage.getItem(`wishlist_${user.id}`)
    ) || [];
  } catch {
    return [];
  }
};

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [shopCategories, setShopCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [currentUser, setCurrentUser] = useState(() =>
    getCurrentUser()
  );

  const [wishlist, setWishlist] = useState(() =>
    getUserWishlist(getCurrentUser())
  );

  useEffect(() => {
    const getData = async () => {
      try {
        const data = await getStoreData();

        setProducts(data.products);
        setCategories(data.categories);
        setShopCategories(data.shopCategories);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, []);

  useEffect(() => {
    const handleAuthChange = () => {
      const user = getCurrentUser();

      setCurrentUser(user);
      setWishlist(getUserWishlist(user));
    };

    window.addEventListener("auth-change", handleAuthChange);

    return () => {
      window.removeEventListener("auth-change", handleAuthChange);
    };
  }, []);

  const addToWishlist = (productId) => {
    if (!currentUser) return false;

    setWishlist((prev) => {
      if (prev.includes(productId)) return prev;

      const updatedWishlist = [...prev, productId];

      localStorage.setItem(
        `wishlist_${currentUser.id}`,
        JSON.stringify(updatedWishlist)
      );

      return updatedWishlist;
    });

    return true;
  };

  const removeFromWishlist = (productId) => {
    if (!currentUser) return;

    setWishlist((prev) => {
      const updatedWishlist = prev.filter(
        (id) => id !== productId
      );

      localStorage.setItem(
        `wishlist_${currentUser.id}`,
        JSON.stringify(updatedWishlist)
      );

      return updatedWishlist;
    });
  };

  const isInWishlist = (productId) => {
    return wishlist.includes(productId);
  };

  const featuredProducts = products.filter(
    (product) => product.isFeatured
  );

  const newArrivalIds = [28, 51, 52, 53];

  const newArrivals = products.filter((product) =>
    newArrivalIds.includes(Number(product.id))
  );

  return (
    <ProductContext.Provider
      value={{
        products,
        categories,
        shopCategories,
        featuredProducts,
        newArrivals,
        loading,
        error,
        currentUser,
        wishlist,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};
