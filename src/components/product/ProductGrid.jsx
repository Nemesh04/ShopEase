
import ProductCard from "./ProductCard";
import "./ProductGrid.css";

const ProductGrid = ({
  products = [],
  onAddToCart,
  onToggleWishlist,
  wishlist = [],
}) => {
  if (products.length === 0) {
    return (
      <div className="product-grid-empty">
        <h3>No Products Found</h3>
        <p>Try changing your search or filters.</p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          onToggleWishlist={onToggleWishlist}
          isWishlisted={wishlist.some(
            (item) => item.id === product.id
          )}
        />
      ))}
    </div>
  );
};

export default ProductGrid;
