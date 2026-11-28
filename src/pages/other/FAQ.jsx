
import { useState } from "react";
import { Plus, Minus, MessageCircle } from "lucide-react";

import SectionHeading from "../../components/common/SectionHeading";
import Button from "../../components/ui/Button";

import "./FAQ.css";

const faqData = [
  {
    question: "How can I place an order?",
    answer:
      "Browse our products, select your favourite item, add it to your cart and proceed to checkout to complete your order.",
  },
  {
    question: "What payment methods are available?",
    answer:
      "ShopEase demo checkout currently supports Cash on Delivery and a demo online payment option.",
  },
  {
    question: "How can I track my order?",
    answer:
      "You can check your order information from your profile's orders section. Order tracking is a demo feature in this project.",
  },
  {
    question: "What is your return policy?",
    answer:
      "Return policy details depend on the product and seller. Please contact customer support for assistance.",
  },
  {
    question: "How much time does delivery take?",
    answer:
      "Delivery time may vary depending on your location and product availability.",
  },
  {
    question: "Can I cancel my order?",
    answer:
      "For this demo project, order cancellation is not connected to a backend. Please contact support for assistance.",
  },
  {
    question: "How do I create an account?",
    answer:
      "Click on the Login or Register option, enter your details and create your ShopEase demo account.",
  },
  {
    question: "How can I contact customer support?",
    answer:
      "Visit our Contact page and submit the contact form. The form currently demonstrates frontend functionality only.",
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <main className="faq-page">
      {/* Hero Section */}
      <section className="faq-hero">
        <div className="faq-hero-icon">
          <MessageCircle size={32} />
        </div>

        <span>HELP CENTER</span>

        <h1>Frequently Asked Questions</h1>

        <p>
          Find quick answers to common questions about shopping
          with ShopEase.
        </p>

        <div className="faq-hero-label">
          WE ARE HERE TO HELP
        </div>
      </section>

      {/* FAQ Content */}
      <section className="faq-content">
        <SectionHeading
          subtitle="GOT QUESTIONS?"
          title="How Can We Help You?"
          description="Explore answers to the questions our customers ask most often."
        />

        <div className="faq-list">
          {faqData.map((item, index) => (
            <div
              className={`faq-item ${
                activeIndex === index ? "faq-active" : ""
              }`}
              key={index}
            >
              <button
                className="faq-question"
                onClick={() => toggleFAQ(index)}
                aria-expanded={activeIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                <span>{item.question}</span>

                <span className="faq-toggle-icon">
                  {activeIndex === index ? (
                    <Minus size={19} />
                  ) : (
                    <Plus size={19} />
                  )}
                </span>
              </button>

              {activeIndex === index && (
                <div
                  className="faq-answer"
                  id={`faq-answer-${index}`}
                >
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div className="faq-contact">
          <div className="faq-contact-icon">
            <MessageCircle size={28} />
          </div>

          <span>NEED MORE HELP?</span>

          <h2>Still Have Questions?</h2>

          <p>
            Can't find the answer you're looking for?
            Our support team is here to help.
          </p>

          <Button onClick={() => (window.location.href = "/contact")}>
            Contact Us
          </Button>
        </div>
      </section>
    </main>
  );
};

export default FAQ;
