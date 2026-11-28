
import { Heart, ShoppingBag } from "lucide-react";
import "./ProductActions.css";

const ProductActions = ({
  onAddToCart,
  onToggleWishlist,
  isWishlisted = false,
}) => {
  return (
    <div className="product-actions">
      <button
        type="button"
        className={`product-wishlist-btn ${
          isWishlisted ? "wishlisted" : ""
        }`}
        onClick={onToggleWishlist}
        aria-label={
          isWishlisted ? "Remove from wishlist" : "Add to wishlist"
        }
      >
        <Heart
          size={18}
          fill={isWishlisted ? "currentColor" : "none"}
        />
      </button>

      <button
        type="button"
        className="product-cart-btn"
        onClick={onAddToCart}
      >
        <ShoppingBag size={16} />
        <span>Add to Cart</span>
      </button>
    </div>
  );
};

export default ProductActions;
