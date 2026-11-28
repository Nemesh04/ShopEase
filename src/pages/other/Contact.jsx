
import React, { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";

import {
  Mail,
  MessageCircle,
  Headphones,
  Send,
  Clock,
  CheckCircle2,
} from "lucide-react";

import SectionHeading from "../../components/common/SectionHeading";
import Button from "../../components/ui/Button";

import "./Contact.css";

// EmailJS Configuration
const EMAILJS_SERVICE_ID = "service_dizjco7";
const EMAILJS_TEMPLATE_ID = "template_mh61yfj";
const EMAILJS_PUBLIC_KEY = "W8ADL96gKCC8PutCt";

// Contact Hero Slides
const contactSlides = [
  {
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1800&q=85",
    title: "We're Here to Help",
    subtitle: "Your satisfaction is our priority.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1800&q=85",
    title: "Let's Connect",
    subtitle: "Have a question? We'd love to hear from you.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1800&q=85",
    title: "Your Shopping Partner",
    subtitle: "We're always ready to make your experience better.",
  },
];

const Contact = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  // Automatic Hero Slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(
        (prev) => (prev + 1) % contactSlides.length
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setSubmitted(false);
  };

  // Handle Contact Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSubmitted(false);

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      setError("Please fill in all fields.");
      return;
    }

    setIsSending(true);

    try {
      const templateParams = {
        from_name: formData.name.trim(),
        from_email: formData.email.trim(),
        reply_to: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
      };

      const response = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        {
          publicKey: EMAILJS_PUBLIC_KEY,
        }
      );

      if (response.status === 200) {
        setSubmitted(true);

        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      }
    } catch (err) {
      console.error("EmailJS Error:", err);
      console.error("EmailJS Status:", err.status);
      console.error("EmailJS Details:", err.text);

      setError(
        err.text || "Something went wrong. Please try again."
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <main className="contact-page">

      {/* Hero Carousel */}
      <section className="contact-hero">
        {contactSlides.map((slide, index) => (
          <div
            key={index}
            className={`contact-slide ${
              currentSlide === index ? "active" : ""
            }`}
            style={{
              backgroundImage: `url(${slide.image})`,
            }}
          >
            <div className="contact-hero-overlay">
              <div className="contact-hero-content">
                <SectionHeading
                  title={slide.title}
                  description={slide.subtitle}
                  align="center"
                  className="contact-banner-heading"
                />
              </div>
            </div>
          </div>
        ))}

        {/* Slider Dots */}
        <div className="contact-slider-dots">
          {contactSlides.map((_, index) => (
            <button
              key={index}
              type="button"
              className={currentSlide === index ? "active" : ""}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Contact Main Content */}
      <section className="contact-content">

        {/* Contact Information */}
        <div className="contact-info">

          <SectionHeading
            subtitle="Contact Us"
            title="Get In Touch"
            description="We would love to hear from you. Contact us anytime."
            align="left"
          />

          {/* Contact Information Cards */}
          <div className="contact-info-cards">

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <Mail size={22} />
              </div>

              <div>
                <h3>Email Us</h3>
                <p>support@shopease.com</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <MessageCircle size={22} />
              </div>

              <div>
                <h3>Chat With Us</h3>
                <p>We're happy to assist you.</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <Headphones size={22} />
              </div>

              <div>
                <h3>Customer Support</h3>
                <p>We're here to help with your orders.</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <Clock size={22} />
              </div>

              <div>
                <h3>Working Hours</h3>
                <p>Monday - Saturday, 9 AM - 6 PM</p>
              </div>
            </div>

          </div>

          {/* Contact Note */}
          <div className="contact-note">
            <h3>Need Help?</h3>

            <p>
              Send us your query using the contact form.
              Our team will get back to you as soon as possible.
            </p>
          </div>

        </div>

        {/* Contact Form */}
        <div className="contact-form-wrapper">

          <div className="contact-form-heading">
            <SectionHeading
              subtitle="Send a Message"
              title="We’re Listening"
              description="Fill out the form below and we'll get back to you."
              align="left"
              size="small"
            />
          </div>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >

            {/* Name */}
            <div className="form-group">
              <label htmlFor="name">Your Name</label>

              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            {/* Email */}
            <div className="form-group">
              <label htmlFor="email">Email Address</label>

              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            {/* Subject */}
            <div className="form-group">
              <label htmlFor="subject">Subject</label>

              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="Enter message subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            {/* Message */}
            <div className="form-group">
              <label htmlFor="message">Your Message</label>

              <textarea
                id="message"
                name="message"
                rows="6"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="contact-error">
                {error}
              </div>
            )}

            {/* Success Message */}
            {submitted && (
              <div className="contact-success">
                <CheckCircle2 size={20} />

                <span>
                  Message sent successfully! Thank you for
                  contacting ShopEase.
                </span>
              </div>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isSending}
              className="contact-submit-btn"
            >
              {isSending ? (
                "Sending..."
              ) : (
                <>
                  <Send size={18} />
                  Send Message
                </>
              )}
            </Button>

          </form>
        </div>

      </section>
    </main>
  );
};

export default Contact;
