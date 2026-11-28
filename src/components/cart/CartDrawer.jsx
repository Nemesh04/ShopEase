
import { X, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { useStore } from "../../context/StoreContext";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";
import "./CartDrawer.css";

const CartDrawer = ({ isOpen, onClose }) => {
  const {
    cart,
    updateQuantity,
    removeFromCart,
  } = useStore();

  const subtotal = cart.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );

  const shipping = subtotal >= 999 || subtotal === 0 ? 0 : 99;

  return (
    <>
      <div
        className={`cart-drawer-overlay ${isOpen ? "active" : ""}`}
        onClick={onClose}
      />

      <aside className={`cart-drawer ${isOpen ? "active" : ""}`}>
        <div className="cart-drawer-header">
          <div>
            <h2>Your Cart</h2>
            <p>{cart.length} items</p>
          </div>

          <button
            type="button"
            className="cart-drawer-close"
            onClick={onClose}
            aria-label="Close cart"
          >
            <X size={22} />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="cart-drawer-empty">
            <ShoppingBag size={45} />
            <h3>Your cart is empty</h3>
            <p>Discover something you love.</p>

            <Link to="/shop" onClick={onClose}>
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-drawer-items">
              {cart.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onUpdateQuantity={updateQuantity}
                  onRemove={removeFromCart}
                />
              ))}
            </div>

            <div className="cart-drawer-footer">
              <CartSummary
                subtotal={subtotal}
                shipping={shipping}
              />

              <Link
                to="/cart"
                className="cart-drawer-view-cart"
                onClick={onClose}
              >
                View Full Cart
              </Link>
            </div>
          </>
        )}
      </aside>
    </>
  );
};

export default CartDrawer;
