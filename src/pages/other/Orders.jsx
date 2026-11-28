
import { useEffect, useState } from "react";
import {
  Package,
  ShoppingBag,
  CalendarDays,
  ArrowRight,
  Truck,
  CreditCard,
  Receipt,
  ChevronRight,
  ShoppingCart,
  Trash2,
  XCircle,
  CheckCircle2,
  AlertCircle,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";

import formatDate from "../../utils/formatDate";
import formatPrice from "../../utils/formatPrice";

import "./Orders.css";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    loadUserOrders();
  }, []);

  // Automatically hide toast after 3 seconds
  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      setToast(null);
    }, 3000);

    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
  };

  const loadUserOrders = () => {
    try {
      const currentUser = JSON.parse(
        localStorage.getItem("currentUser") || "null"
      );

      const savedOrders = JSON.parse(
        localStorage.getItem("orders") || "[]"
      );

      if (!currentUser?.email || !Array.isArray(savedOrders)) {
        setOrders([]);
        return;
      }

      const userOrders = savedOrders
        .filter(
          (order) =>
            order.customer?.email?.trim().toLowerCase() ===
            currentUser.email.trim().toLowerCase()
        )
        .sort(
          (a, b) =>
            new Date(b.orderDate || b.date || 0).getTime() -
            new Date(a.orderDate || a.date || 0).getTime()
        );

      setOrders(userOrders);
    } catch (error) {
      console.error("Unable to load orders:", error);
      setOrders([]);
    }
  };

  // Save updated orders
  const saveOrders = (updatedUserOrders) => {
    try {
      const currentUser = JSON.parse(
        localStorage.getItem("currentUser") || "null"
      );

      const allOrders = JSON.parse(
        localStorage.getItem("orders") || "[]"
      );

      if (!currentUser?.email || !Array.isArray(allOrders)) {
        return false;
      }

      const userEmail = currentUser.email.trim().toLowerCase();

      const otherUserOrders = allOrders.filter(
        (order) =>
          order.customer?.email?.trim().toLowerCase() !== userEmail
      );

      localStorage.setItem(
        "orders",
        JSON.stringify([...otherUserOrders, ...updatedUserOrders])
      );

      setOrders(updatedUserOrders);
      return true;
    } catch (error) {
      console.error("Unable to save orders:", error);
      return false;
    }
  };

  // Cancel order
  const handleCancelOrder = (orderId) => {
    const updatedOrders = orders.map((order) =>
      order.orderId === orderId
        ? { ...order, status: "Cancelled" }
        : order
    );

    const saved = saveOrders(updatedOrders);

    if (saved) {
      showToast("Order cancelled successfully!", "success");
    } else {
      showToast("Unable to cancel order. Please try again.", "error");
    }
  };

  // Delete single order
  const handleDeleteOrder = (orderId) => {
    const updatedOrders = orders.filter(
      (order) => order.orderId !== orderId
    );

    const saved = saveOrders(updatedOrders);

    if (saved) {
      showToast("Order history deleted successfully!", "success");
    } else {
      showToast("Unable to delete order. Please try again.", "error");
    }
  };

  // Clear all order history
  const handleClearAllHistory = () => {
    if (orders.length === 0) return;

    const saved = saveOrders([]);

    if (saved) {
      showToast("All order history cleared successfully!", "success");
    } else {
      showToast("Unable to clear history. Please try again.", "error");
    }
  };

  const canCancelOrder = (status) => {
    const value = (status || "Placed").toLowerCase();

    return value === "placed" || value === "processing";
  };

  const getPaymentLabel = (method) => {
    if (method === "cod") return "Cash on Delivery";
    if (method === "online") return "Online Payment";
    return "N/A";
  };

  const getStatusClass = (status) => {
    const value = (status || "Placed").toLowerCase();

    if (value.includes("deliver")) return "delivered";
    if (value.includes("cancel")) return "cancelled";
    if (value.includes("ship")) return "shipped";
    if (value.includes("process")) return "processing";

    return "placed";
  };

  const getStatusIcon = (status) => {
    const value = (status || "Placed").toLowerCase();

    if (value.includes("deliver")) return <Package size={15} />;
    if (value.includes("cancel")) return <XCircle size={15} />;

    return <Truck size={15} />;
  };

  return (
    <main className="orders-page">
      <div className="orders-container">

        {/* PAGE HEADING */}
        <div className="orders-heading">
          <div className="orders-heading-content">
            <span className="orders-eyebrow">YOUR ACCOUNT</span>
            <h1>My Orders</h1>
            <p>
              Track your purchases and keep an eye on your shopping journey.
            </p>
          </div>

          <div className="orders-heading-icon">
            <Package size={30} strokeWidth={1.5} />
          </div>
        </div>

        {/* ORDER SUMMARY */}
        {orders.length > 0 && (
          <div className="orders-summary">
            <div className="orders-summary-icon">
              <ShoppingBag size={22} />
            </div>

            <div className="orders-summary-count">
              <span>Total Orders</span>
              <strong>{orders.length}</strong>
            </div>

            <div className="orders-summary-divider"></div>

            <div className="orders-summary-message">
              <span>Your Shopping History</span>
              <p>All your purchases in one place.</p>
            </div>

            <button
              type="button"
              className="orders-clear-btn"
              onClick={handleClearAllHistory}
            >
              <Trash2 size={15} />
              Clear All History
            </button>
          </div>
        )}

        {/* EMPTY STATE */}
        {orders.length === 0 ? (
          <div className="orders-empty">
            <div className="orders-empty-icon">
              <ShoppingCart size={38} strokeWidth={1.5} />
            </div>

            <span className="orders-empty-label">
              YOUR ORDER HISTORY
            </span>

            <h2>No Orders Yet</h2>

            <p>
              Looks like you haven't made your first purchase.
              Explore our collection and find something you love.
            </p>

            <Link to="/shop" className="orders-shop-btn">
              Start Shopping
              <ArrowRight size={17} />
            </Link>
          </div>
        ) : (
          <>
            {/* ORDER COUNT */}
            <div className="orders-section-heading">
              <div>
                <span>RECENT ACTIVITY</span>
                <h2>Your Purchases</h2>
              </div>

              <p>
                {orders.length} {orders.length === 1 ? "Order" : "Orders"}
              </p>
            </div>

            {/* ORDER LIST */}
            <div className="orders-list">
              {orders.map((order, index) => (
                <article
                  className="order-card"
                  key={order.orderId || `order-${index}`}
                >
                  {/* CARD HEADER */}
                  <div className="order-top">
                    <div className="order-id-group">
                      <div className="order-id-icon">
                        <Receipt size={19} />
                      </div>

                      <div>
                        <span className="order-label">ORDER ID</span>
                        <h3>{order.orderId || "N/A"}</h3>
                      </div>
                    </div>

                    <span
                      className={`order-status ${getStatusClass(
                        order.status
                      )}`}
                    >
                      {getStatusIcon(order.status)}
                      {order.status || "Placed"}
                    </span>
                  </div>

                  {/* ORDER DETAILS */}
                  <div className="order-meta">
                    <div>
                      <CalendarDays size={17} />
                      <span>
                        {formatDate(order.orderDate || order.date) ||
                          "Date unavailable"}
                      </span>
                    </div>

                    <div>
                      <CreditCard size={17} />
                      <span>
                        {getPaymentLabel(order.paymentMethod)}
                      </span>
                    </div>
                  </div>

                  {/* PRODUCTS */}
                  <div className="order-products">
                    <div className="order-products-heading">
                      <span>ORDER ITEMS</span>
                      <span>
                        {Array.isArray(order.products)
                          ? order.products.length
                          : 0}{" "}
                        Items
                      </span>
                    </div>

                    {(Array.isArray(order.products)
                      ? order.products
                      : []
                    ).map((product, productIndex) => (
                      <div
                        className="order-product"
                        key={product.id || productIndex}
                      >
                        <div className="order-product-image">
                          <img
                            src={product.image}
                            alt={product.name || "Product"}
                          />
                        </div>

                        <div className="order-product-details">
                          <h4>{product.name || "Product"}</h4>
                          <p>Qty: {product.quantity || 1}</p>
                        </div>

                        <strong className="order-product-price">
                          {formatPrice(
                            Number(product.price || 0) *
                              Number(product.quantity || 1)
                          )}
                        </strong>
                      </div>
                    ))}
                  </div>

                  {/* CARD FOOTER */}
                  <div className="order-bottom">
                    <div>
                      <span>Total Amount</span>
                      <strong>{formatPrice(order.total)}</strong>
                    </div>

                    <span className="order-footer-note">
                      Order Summary
                      <ChevronRight size={16} />
                    </span>
                  </div>

                  {/* ORDER ACTIONS */}
                  <div className="order-actions">
                    {canCancelOrder(order.status) && (
                      <button
                        type="button"
                        className="order-cancel-btn"
                        onClick={() =>
                          handleCancelOrder(order.orderId)
                        }
                      >
                        <XCircle size={16} />
                        Cancel Order
                      </button>
                    )}

                    <button
                      type="button"
                      className="order-delete-btn"
                      onClick={() =>
                        handleDeleteOrder(order.orderId)
                      }
                    >
                      <Trash2 size={16} />
                      Delete History
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>

      {/* TOAST NOTIFICATION */}
      {toast && (
        <div
          className={`orders-toast ${toast.type}`}
          role="status"
          aria-live="polite"
        >
          <span className="orders-toast-icon">
            {toast.type === "success" ? (
              <CheckCircle2 size={20} />
            ) : (
              <AlertCircle size={20} />
            )}
          </span>

          <span className="orders-toast-message">
            {toast.message}
          </span>

          <button
            type="button"
            className="orders-toast-close"
            onClick={() => setToast(null)}
            aria-label="Close notification"
          >
            <X size={17} />
          </button>
        </div>
      )}
    </main>
  );
};

export default Orders;
