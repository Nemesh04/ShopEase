
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import "./Footer.css";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    const emailValue = email.trim().toLowerCase();

    if (!emailValue) return;

    const subscribedEmails =
      JSON.parse(localStorage.getItem("subscribedEmails")) || [];

    if (subscribedEmails.includes(emailValue)) {
      setMessage("You are already subscribed!");
      return;
    }

    subscribedEmails.push(emailValue);

    localStorage.setItem(
      "subscribedEmails",
      JSON.stringify(subscribedEmails)
    );

    setMessage("Thank you for subscribing!");
    setEmail("");
  };

  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            Shop<span>Ease</span><small>.</small>
          </Link>

          <p>
            Discover quality products, modern styles and a better
            shopping experience — all in one place.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        {/* Customer Support */}
        <div className="footer-column">
          <h3>Customer Support</h3>
          <Link to="/faq">FAQs</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms & Conditions</Link>
          <Link to="/cart">My Cart</Link>
          <Link to="/wishlist">My Wishlist</Link>
          <Link to="/orders">My Orders</Link>
          <Link to="/profile">My Account</Link>
          <Link to="/notifications">Notifications</Link>
        </div>

        {/* Newsletter */}
        <div className="footer-newsletter">
          <h3>Stay Updated</h3>

          <p>
            Subscribe to receive updates about new arrivals and offers.
          </p>

          <form onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setMessage("");
              }}
              required
              aria-label="Email address"
            />

            <button type="submit" aria-label="Subscribe">
              <ArrowRight size={19} />
            </button>
          </form>

          {message && (
            <p className="newsletter-message">{message}</p>
          )}
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} ShopEase. All rights reserved.
        </p>

        <p>Designed for a better shopping experience.</p>
      </div>
    </footer>
  );
};

export default Footer;
