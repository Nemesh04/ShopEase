
import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";

import { useStore } from "../../context/StoreContext";
import Button from "../../components/ui/Button";

import "./Wishlist.css";

const Wishlist = () => {
  const {
    wishlist,
    removeFromWishlist,
    addToCart,
  } = useStore();

  const handleAddToCart = (product) => {
    addToCart(product);
    removeFromWishlist(product.id);
  };

  return (
    <main className="wishlist-page">
      <div className="container">

        <div className="wishlist-heading">
          <span>YOUR FAVORITES</span>
          <h1>My Wishlist</h1>
          <p>All the products you love, in one place.</p>
        </div>

        {wishlist.length === 0 ? (
          <div className="wishlist-empty">
            <Heart size={55} />
            <h2>Your Wishlist is Empty</h2>
            <p>Save your favorite products here.</p>

            <Link to="/shop">
              <Button>Explore Products</Button>
            </Link>
          </div>
        ) : (
          <div className="wishlist-grid">

            {wishlist.map((product) => (
              <div className="wishlist-card" key={product.id}>

                <Link
                  to={`/product/${product.id}`}
                  className="wishlist-image"
                >
                  <img src={product.image} alt={product.name} />
                </Link>

                <button
                  className="wishlist-remove"
                  onClick={() => removeFromWishlist(product.id)}
                  aria-label={`Remove ${product.name}`}
                >
                  <Trash2 size={17} />
                </button>

                <div className="wishlist-info">
                  <span>{product.category}</span>

                  <h3>
                    <Link to={`/product/${product.id}`}>
                      {product.name}
                    </Link>
                  </h3>

                  <strong>
                    ₹{product.price.toLocaleString("en-IN")}
                  </strong>

                  <Button onClick={() => handleAddToCart(product)}>
                    <ShoppingBag size={16} />
                    Add to Cart
                  </Button>
                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </main>
  );
};

export default Wishlist;
