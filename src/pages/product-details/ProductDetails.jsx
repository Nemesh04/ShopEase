
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

import {
  Heart,
  Star,
  ShoppingBag,
  Minus,
  Plus,
  ArrowLeft,
} from "lucide-react";

import products from "../../data/products";
import Button from "../../components/ui/Button";
import { useStore } from "../../context/StoreContext";

import "./ProductDetails.css";

const ProductDetails = () => {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const {
    addToCart,
    toggleWishlist,
    isWishlisted,
  } = useStore();

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  // Reset quantity and message when product changes
  useEffect(() => {
    setQuantity(1);
    setAdded(false);
  }, [id]);

  // Hide success message after 2 seconds
  useEffect(() => {
    if (!added) return;

    const timer = setTimeout(() => {
      setAdded(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [added]);

  // Product not found
  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found</h2>
        <Link to="/shop">Back to Shop</Link>
      </div>
    );
  }

  const wishlisted = isWishlisted(product.id);

  // Increase quantity
  const increaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  // Decrease quantity
  const decreaseQuantity = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  // Add product to cart
  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
  };

  // Toggle wishlist
  const handleWishlist = () => {
    toggleWishlist(product);
  };

  return (
    <main className="product-details-page">
      <div className="container">

        {/* Back to Shop */}
        <Link to="/shop" className="back-to-shop">
          <ArrowLeft size={17} />
          Back to Shop
        </Link>

        <div className="product-details-layout">

          {/* Product Image */}
          <div className="product-details-image">
            <span className="details-product-tag">
              {product.tag}
            </span>

            <img
              src={product.image}
              alt={product.name}
            />
          </div>

          {/* Product Information */}
          <div className="product-details-info">

            <span className="details-category">
              {product.category}
            </span>

            <h1>{product.name}</h1>

            {/* Rating */}
            <div className="details-rating">
              <Star size={17} fill="currentColor" />
              <strong>{product.rating}</strong>
              <span>Customer Rating</span>
            </div>

            {/* Price */}
            <div className="details-price">
              <strong>
                ₹{Number(product.price).toLocaleString("en-IN")}
              </strong>

              {product.oldPrice && (
                <del>
                  ₹{Number(product.oldPrice).toLocaleString("en-IN")}
                </del>
              )}
            </div>

            {/* Description */}
            <p className="details-description">
              {product.description}
            </p>

            <div className="details-divider" />

            {/* Quantity */}
            <div className="quantity-section">
              <span>Quantity</span>

              <div className="quantity-control">
                <button
                  type="button"
                  onClick={decreaseQuantity}
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                >
                  <Minus size={16} />
                </button>

                <strong>{quantity}</strong>

                <button
                  type="button"
                  onClick={increaseQuantity}
                  aria-label="Increase quantity"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="details-actions">

              <Button
                variant="primary"
                onClick={handleAddToCart}
              >
                <ShoppingBag size={18} />
                {added ? "Added to Cart!" : "Add to Cart"}
              </Button>

              <button
                type="button"
                className={`details-wishlist ${
                  wishlisted ? "active" : ""
                }`}
                onClick={handleWishlist}
                aria-label={
                  wishlisted
                    ? "Remove from wishlist"
                    : "Add to wishlist"
                }
              >
                <Heart
                  size={20}
                  fill={wishlisted ? "currentColor" : "none"}
                />
              </button>

            </div>

            {/* Benefits */}
            <div className="details-benefits">
              <p>✓ Free Shipping on orders above ₹999</p>
              <p>✓ Secure Shopping Experience</p>
              <p>✓ Quality Products</p>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
};

export default ProductDetails;
