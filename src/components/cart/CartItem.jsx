
import { Trash2, Plus, Minus } from "lucide-react";
import "./CartItem.css";

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  return (
    <div className="cart-item">
      <div className="cart-item-image">
        <img src={item.image} alt={item.name} />
      </div>

      <div className="cart-item-details">
        <h3>{item.name}</h3>

        <p className="cart-item-category">
          {item.category}
        </p>

        <div className="cart-item-price">
          ₹{Number(item.price).toLocaleString("en-IN")}
        </div>

        <div className="cart-item-actions">
          <div className="cart-quantity">
            <button
              type="button"
              onClick={() =>
                onUpdateQuantity(item.id, item.quantity - 1)
              }
              disabled={item.quantity <= 1}
              aria-label="Decrease quantity"
            >
              <Minus size={14} />
            </button>

            <span>{item.quantity}</span>

            <button
              type="button"
              onClick={() =>
                onUpdateQuantity(item.id, item.quantity + 1)
              }
              aria-label="Increase quantity"
            >
              <Plus size={14} />
            </button>
          </div>

          <button
            type="button"
            className="cart-remove-btn"
            onClick={() => onRemove(item.id)}
          >
            <Trash2 size={16} />
            Remove
          </button>
        </div>
      </div>

      <div className="cart-item-total">
        ₹{(Number(item.price) * item.quantity).toLocaleString("en-IN")}
      </div>
    </div>
  );
};

export default CartItem;
