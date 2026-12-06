
import { Heart } from "lucide-react";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ProductContext } from "../../Context/ProductContext";

const WishlistButton = ({ product }) => {
  const navigate = useNavigate();

  const {
    currentUser,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
  } = useContext(ProductContext);

  const isFavorite = isInWishlist(product.id);

  const handleWishlist = () => {
    if (!currentUser) {
      navigate("/login");
      return;
    }

    if (isFavorite) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product.id);
    }
  };

  return (
    <button
      type="button"
      onClick={handleWishlist}
      aria-label="Toggle wishlist"
      className="rounded-full p-2 transition hover:scale-110"
    >
      <Heart
        size={21}
        className={
          isFavorite
            ? "fill-red-500 text-red-500"
            : "fill-gray-200 text-gray-500 hover:text-red-500"
        }
      />
    </button>
  );
};

export default WishlistButton;
