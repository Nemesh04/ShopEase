
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  CheckCircle,
  LockKeyhole,
  ShoppingBag,
} from "lucide-react";

import { useStore } from "../../context/StoreContext";
import Button from "../../components/ui/Button";

import "./Checkout.css";

// Safely get the currently logged-in user
const getSavedUser = () => {
  try {
    const user = JSON.parse(
      localStorage.getItem("currentUser") || "null"
    );

    return user && typeof user === "object" ? user : {};
  } catch {
    return {};
  }
};

// Load only the logged-in user's details
const getInitialFormData = () => {
  const user = getSavedUser();

  return {
    name: user.name || "",
    email: user.email || "",
    phone: user.phone || "",
    address: user.address || "",
    city: user.city || "",
    state: user.state || "",
    pincode: user.pincode || "",
  };
};

const Checkout = () => {
  const { cart, clearCart } = useStore();

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState(getInitialFormData);

  // Refresh details when Checkout mounts
  useEffect(() => {
    setFormData(getInitialFormData());
  }, []);

  const subtotal = cart.reduce(
    (total, item) =>
      total + Number(item.price) * Number(item.quantity),
    0
  );

  const shipping = subtotal >= 999 || subtotal === 0 ? 0 : 99;
  const total = subtotal + shipping;

  // Handle form changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Update the profile of the currently logged-in user
  const saveUpdatedProfile = (cleanedData) => {
    const currentUser = getSavedUser();

    // Do not update a profile for guest checkout
    if (!currentUser.email) return;

    const oldEmail = currentUser.email.trim().toLowerCase();

    let users = [];

    try {
      users = JSON.parse(localStorage.getItem("users") || "[]");
    } catch {
      throw new Error("Unable to read saved users.");
    }

    if (!Array.isArray(users)) {
      throw new Error("Invalid user data.");
    }

    const userExists = users.some(
      (user) =>
        user.email?.trim().toLowerCase() === oldEmail
    );

    if (!userExists) {
      throw new Error("Logged-in user was not found.");
    }

    const newEmail = cleanedData.email.toLowerCase();

    const duplicateEmail = users.some(
      (user) =>
        user.email?.trim().toLowerCase() === newEmail &&
        user.email?.trim().toLowerCase() !== oldEmail
    );

    if (duplicateEmail) {
      throw new Error("This email is already used by another account.");
    }

    const updatedUsers = users.map((user) =>
      user.email?.trim().toLowerCase() === oldEmail
        ? { ...user, ...cleanedData }
        : user
    );

    const updatedUser = {
      ...currentUser,
      ...cleanedData,
    };

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    localStorage.setItem("currentUser", JSON.stringify(updatedUser));
  };

  // Place order
  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (isSubmitting || cart.length === 0) return;

    const cleanedData = {
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
      address: formData.address.trim(),
      city: formData.city.trim(),
      state: formData.state.trim(),
      pincode: formData.pincode.trim(),
    };

    // Required fields validation
    if (Object.values(cleanedData).some((value) => !value)) {
      alert("Please complete all checkout details.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[6-9]\d{9}$/;
    const pincodeRegex = /^\d{6}$/;

    if (!emailRegex.test(cleanedData.email)) {
      alert("Please enter a valid email address.");
      return;
    }

    if (!phoneRegex.test(cleanedData.phone)) {
      alert("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (!pincodeRegex.test(cleanedData.pincode)) {
      alert("Please enter a valid 6-digit PIN code.");
      return;
    }

    if (!["cod", "online"].includes(paymentMethod)) {
      alert("Please select a valid payment method.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Update the logged-in user's profile
      saveUpdatedProfile(cleanedData);

      // Create order with a separate delivery details snapshot
      const order = {
        orderId: "SE" + Date.now(),
        customer: { ...cleanedData },
        products: [...cart],
        paymentMethod,
        subtotal,
        shipping,
        total,
        status: "Confirmed",
        orderDate: new Date().toISOString(),
      };

      let savedOrders = [];

      try {
        savedOrders = JSON.parse(
          localStorage.getItem("orders") || "[]"
        );
      } catch {
        throw new Error("Unable to read saved orders.");
      }

      if (!Array.isArray(savedOrders)) {
        throw new Error("Invalid orders data.");
      }

      localStorage.setItem(
        "orders",
        JSON.stringify([...savedOrders, order])
      );

      setOrderId(order.orderId);
      clearCart();
      setOrderPlaced(true);
    } catch (error) {
      console.error("Order error:", error);
      alert(error.message || "Unable to place order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Order success screen
  if (orderPlaced) {
    return (
      <main className="checkout-success">
        <CheckCircle size={65} />

        <h1>Order Placed Successfully!</h1>

        <p>
          Thank you for shopping with ShopEase.
          Your demo order has been confirmed.
        </p>

        <p>
          Order ID: <strong>{orderId}</strong>
        </p>

        <Link to="/orders">
          <Button>View My Orders</Button>
        </Link>

        <Link to="/shop">
          <Button variant="outline">Continue Shopping</Button>
        </Link>
      </main>
    );
  }

  // Empty cart screen
  if (cart.length === 0) {
    return (
      <main className="checkout-empty">
        <ShoppingBag size={55} />

        <h2>Your Cart is Empty</h2>

        <p>Add products before proceeding to checkout.</p>

        <Link to="/shop">
          <Button>Go to Shop</Button>
        </Link>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="container">
        <div className="checkout-heading">
          <span>SECURE CHECKOUT</span>
          <h1>Complete Your Order</h1>
          <p>Enter your details to place your order.</p>
        </div>

        <form className="checkout-layout" onSubmit={handlePlaceOrder}>
          <div className="checkout-form-section">

            {/* CONTACT INFORMATION */}
            <section className="checkout-card">
              <h2>01. Contact Information</h2>

              <div className="checkout-fields">
                <div className="checkout-field full-width">
                  <label htmlFor="checkout-name">Full Name</label>
                  <input
                    id="checkout-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    maxLength="60"
                    autoComplete="name"
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label htmlFor="checkout-email">Email Address</label>
                  <input
                    id="checkout-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@email.com"
                    autoComplete="email"
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label htmlFor="checkout-phone">Phone Number</label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    pattern="[6-9][0-9]{9}"
                    maxLength="10"
                    inputMode="numeric"
                    autoComplete="tel"
                    required
                  />
                </div>
              </div>
            </section>

            {/* DELIVERY ADDRESS */}
            <section className="checkout-card">
              <h2>02. Delivery Address</h2>

              <div className="checkout-fields">
                <div className="checkout-field full-width">
                  <label htmlFor="checkout-address">Full Address</label>
                  <textarea
                    id="checkout-address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="House number, street, area..."
                    rows="3"
                    maxLength="250"
                    autoComplete="street-address"
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label htmlFor="checkout-city">City</label>
                  <input
                    id="checkout-city"
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Enter city"
                    autoComplete="address-level2"
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label htmlFor="checkout-state">State</label>
                  <input
                    id="checkout-state"
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    placeholder="Enter state"
                    autoComplete="address-level1"
                    required
                  />
                </div>

                <div className="checkout-field full-width">
                  <label htmlFor="checkout-pincode">PIN Code</label>
                  <input
                    id="checkout-pincode"
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    placeholder="6-digit PIN code"
                    pattern="[0-9]{6}"
                    maxLength="6"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    required
                  />
                </div>
              </div>

              <p className="checkout-profile-note">
                You can edit your saved delivery details before placing
                your order.
              </p>
            </section>

            {/* PAYMENT METHOD */}
            <section className="checkout-card">
              <h2>03. Payment Method</h2>

              <label className="payment-option">
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />

                <span>
                  <strong>Cash on Delivery</strong>
                  <small>Pay when your order arrives</small>
                </span>
              </label>

              <label className="payment-option">
                <input
                  type="radio"
                  name="payment"
                  value="online"
                  checked={paymentMethod === "online"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />

                <span>
                  <strong>Online Payment (Demo)</strong>
                  <small>No actual payment will be processed</small>
                </span>
              </label>
            </section>
          </div>

          {/* ORDER SUMMARY */}
          <aside className="checkout-summary">
            <h2>Order Summary</h2>

            <div className="checkout-products">
              {cart.map((item) => (
                <div className="checkout-product" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div>
                    <h4>{item.name}</h4>
                    <span>Qty: {item.quantity}</span>
                  </div>

                  <strong>
                    ₹{(
                      Number(item.price) * Number(item.quantity)
                    ).toLocaleString("en-IN")}
                  </strong>
                </div>
              ))}
            </div>

            <div className="checkout-price-row">
              <span>Subtotal</span>
              <strong>₹{subtotal.toLocaleString("en-IN")}</strong>
            </div>

            <div className="checkout-price-row">
              <span>Shipping</span>
              <strong>{shipping === 0 ? "FREE" : `₹${shipping}`}</strong>
            </div>

            <div className="checkout-grand-total">
              <span>Total Amount</span>
              <strong>₹{total.toLocaleString("en-IN")}</strong>
            </div>

            <Button
              type="submit"
              className="place-order-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Placing Order..." : "Place Order"}
            </Button>

            <div className="checkout-secure">
              <LockKeyhole size={15} />
              Secure Demo Checkout
            </div>

            <p className="checkout-demo-note">
              This is a frontend demo. No real payment is collected.
            </p>
          </aside>
        </form>
      </div>
    </main>
  );
};

export default Checkout;
