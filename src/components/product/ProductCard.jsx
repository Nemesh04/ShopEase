
import { Link } from "react-router-dom";

import ProductImage from "./ProductImage";
import ProductRating from "./ProductRating";
import ProductPrice from "./ProductPrice";
import ProductActions from "./ProductActions";

import "./ProductCard.css";

const ProductCard = ({
  product,
  onAddToCart,
  onToggleWishlist,
  isWishlisted = false,
}) => {
  if (!product) return null;

  return (
    <article className="product-card">
      <Link
        to={`/product/${product.id}`}
        className="product-card-image-link"
      >
        <ProductImage
          image={product.image}
          name={product.name}
          tag={product.tag}
        />
      </Link>

      <div className="product-card-content">
        <span className="product-card-category">
          {product.category}
        </span>

        <Link
          to={`/product/${product.id}`}
          className="product-card-title"
        >
          {product.name}
        </Link>

        <ProductRating rating={product.rating} />

        <ProductPrice
          price={product.price}
          oldPrice={product.oldPrice}
        />

        <ProductActions
          onAddToCart={() => onAddToCart?.(product)}
          onToggleWishlist={() => onToggleWishlist?.(product)}
          isWishlisted={isWishlisted}
        />
      </div>
    </article>
  );
};

export default ProductCard;
