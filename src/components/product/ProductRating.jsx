
import { Star } from "lucide-react";
import "./ProductRating.css";

const ProductRating = ({ rating = 0 }) => {
  return (
    <div className="product-rating">
      <Star size={14} fill="currentColor" />
      <span>{Number(rating).toFixed(1)}</span>
    </div>
  );
};

export default ProductRating;
