
import { ArrowRight, Tag } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./CartSummary.css";

const CartSummary = ({ subtotal, shipping = 0 }) => {
  const navigate = useNavigate();

  const total = subtotal + shipping;

  return (
    <div className="cart-summary">
      <h2>Order Summary</h2>

      <div className="cart-summary-row">
        <span>Subtotal</span>
        <span>₹{subtotal.toLocaleString("en-IN")}</span>
      </div>

      <div className="cart-summary-row">
        <span>Shipping</span>
        <span>
          {shipping === 0
            ? "Free"
            : `₹${shipping.toLocaleString("en-IN")}`}
        </span>
      </div>

      <div className="cart-summary-offer">
        <Tag size={16} />
        <span>Free shipping on orders above ₹999</span>
      </div>

      <div className="cart-summary-total">
        <span>Total</span>
        <strong>₹{total.toLocaleString("en-IN")}</strong>
      </div>

      <button
        type="button"
        className="cart-checkout-btn"
        onClick={() => navigate("/checkout")}
        disabled={subtotal <= 0}
      >
        Proceed to Checkout
        <ArrowRight size={18} />
      </button>

      <p className="cart-summary-note">
        Taxes and other charges are calculated at checkout.
      </p>
    </div>
  );
};

export default CartSummary;
