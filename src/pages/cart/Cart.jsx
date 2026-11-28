
import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";

import { useStore } from "../../context/StoreContext";
import Button from "../../components/ui/Button";
import CartItem from "../../components/cart/CartItem";
import CartSummary from "../../components/cart/CartSummary";
import formatPrice from "../../utils/formatPrice";

import "./Cart.css";

const Cart = () => {
  const {
    cart,
    removeFromCart,
    updateQuantity,
  } = useStore();

  const subtotal = cart.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );

  const shipping = subtotal >= 999 || subtotal === 0 ? 0 : 99;

  if (cart.length === 0) {
    return (
      <main className="cart-page">
        <div className="cart-empty">
          <ShoppingBag size={55} />

          <h2>Your Cart is Empty</h2>

          <p>
            Looks like you haven't added anything to your cart yet.
          </p>

          <Link to="/shop">
            <Button>Continue Shopping</Button>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <div className="container">

        <div className="cart-header">
          <div>
            <span className="cart-subtitle">
              YOUR SHOPPING BAG
            </span>

            <h1>Shopping Cart</h1>
          </div>

          <Link to="/shop">
            Continue Shopping
          </Link>
        </div>

        <div className="cart-layout">

          <div className="cart-items">
            {cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onUpdateQuantity={updateQuantity}
                onRemove={removeFromCart}
              />
            ))}
          </div>

          <aside className="cart-summary-wrapper">

            <CartSummary
              subtotal={subtotal}
              shipping={shipping}
            />

            <div className="cart-free-shipping-message">
              {shipping === 0
                ? "You have unlocked free shipping!"
                : `Add ${formatPrice(999 - subtotal)} more for free shipping.`}
            </div>

            <span className="cart-secure-note">
              Secure and safe checkout
            </span>

          </aside>

        </div>
      </div>
    </main>
  );
};

export default Cart;
