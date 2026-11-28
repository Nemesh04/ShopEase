
import {
  FileText,
  ShoppingBag,
  UserRound,
  CreditCard,
  Truck,
  ShieldCheck,
  RefreshCw,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import SectionHeading from "../../components/common/SectionHeading";
import "./Terms.css";

const terms = [
  {
    icon: <ShoppingBag size={22} />,
    number: "01",
    title: "Use of Website",
    text: "ShopEase is a demonstration e-commerce application. Users can browse products, add items to their cart and explore shopping features.",
  },
  {
    icon: <UserRound size={22} />,
    number: "02",
    title: "User Account",
    text: "Users are responsible for maintaining the accuracy of their account information. This demo does not provide production-grade account security.",
  },
  {
    icon: <CreditCard size={22} />,
    number: "03",
    title: "Pricing and Payments",
    text: "All product prices are sample prices. Online payment is only a demonstration and no real payment is processed.",
  },
  {
    icon: <Truck size={22} />,
    number: "04",
    title: "Orders and Delivery",
    text: "Orders placed in this demo are stored in browser Local Storage. No actual product shipment or delivery is provided.",
  },
  {
    icon: <ShieldCheck size={22} />,
    number: "05",
    title: "Limitation of Use",
    text: "ShopEase is provided for learning and demonstration purposes. Do not use it to submit real payment information or sensitive personal data.",
  },
  {
    icon: <RefreshCw size={22} />,
    number: "06",
    title: "Changes to Terms",
    text: "These terms may be updated as the demonstration application develops.",
  },
];

const Terms = () => {
  return (
    <main className="terms-page">

      {/* Hero Section */}
      <section className="terms-hero">
        <div className="terms-hero-circle terms-circle-one"></div>
        <div className="terms-hero-circle terms-circle-two"></div>

        <div className="terms-hero-content">
          <div className="terms-hero-icon">
            <FileText size={32} />
          </div>

          <span className="terms-hero-label">
            PLEASE READ CAREFULLY
          </span>

          <h1>Terms & Conditions</h1>

          <p>
            Understanding the guidelines that help make your
            ShopEase experience simple, safe and enjoyable.
          </p>

          <div className="terms-updated">
            <span></span>
            Last Updated: November 2026
          </div>
        </div>
      </section>

      {/* Terms Content */}
      <section className="terms-content">

        <SectionHeading
          subtitle="OUR TERMS"
          title="Terms of Service"
          description="By using ShopEase, you acknowledge and agree to the following conditions."
        />

        <div className="terms-intro">
          <div className="terms-intro-icon">
            <ShieldCheck size={24} />
          </div>

          <div>
            <h3>A Clear and Simple Shopping Experience</h3>
            <p>
              Please take a moment to review these terms before
              using our demonstration platform.
            </p>
          </div>
        </div>

        <div className="terms-list">
          {terms.map((item) => (
            <article className="terms-card" key={item.number}>

              <div className="terms-card-number">
                {item.number}
              </div>

              <div className="terms-icon">
                {item.icon}
              </div>

              <div className="terms-card-content">
                <h2>{item.title}</h2>
                <p>{item.text}</p>
              </div>

              <div className="terms-card-arrow">
                <ArrowRight size={18} />
              </div>

            </article>
          ))}
        </div>

        {/* Important Notice */}
        <div className="terms-notice">
          <div className="terms-notice-icon">
            <ShieldCheck size={23} />
          </div>

          <div>
            <span>IMPORTANT NOTICE</span>
            <h3>Demonstration Application</h3>
            <p>
              ShopEase is a learning and demonstration project.
              Its features are not intended for real commercial
              transactions or actual product delivery.
            </p>
          </div>
        </div>

        {/* Contact Section */}
        <div className="terms-footer">
          <div>
            <span>NEED MORE INFORMATION?</span>
            <h3>Have Questions About Our Terms?</h3>
            <p>
              If you need clarification about these conditions,
              our team would be happy to help.
            </p>
          </div>

          <Link to="/contact" className="terms-contact-btn">
            Contact Us
            <ArrowRight size={17} />
          </Link>
        </div>

      </section>
    </main>
  );
};

export default Terms;
