
import { useEffect, useState } from "react";
import {
  Target,
  Eye,
  Award,
  Truck,
  ShieldCheck,
  Headphones,
  Heart,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import SectionHeading from "../../components/common/SectionHeading";
import "./About.css";

const heroSlides = [
  {
    label: "ABOUT SHOPEASE",
    title: "Shopping Made Simple. Style Made Special.",
    description:
      "Discover a better way to shop with products that bring quality, convenience and style together.",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600",
  },
  {
    label: "DISCOVER SHOPEASE",
    title: "Everything You Need, All in One Place.",
    description:
      "Explore different collections and discover products that make your everyday lifestyle better.",
    image:
      "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1600",
  },
  {
    label: "YOUR STYLE, YOUR CHOICE",
    title: "A Better Way to Shop Online.",
    description:
      "Enjoy a simple, convenient and enjoyable shopping experience with ShopEase.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600",
  },
];

const storyImages = [
  "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000",
  "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1000",
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000",
  "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1000",
];

const values = [
  {
    icon: Award,
    title: "Quality First",
    description: "We focus on offering quality products for everyday needs.",
  },
  {
    icon: ShieldCheck,
    title: "Customer Trust",
    description: "We believe in honest shopping and a reliable experience.",
  },
  {
    icon: Heart,
    title: "Customer Satisfaction",
    description: "Your shopping experience is always important to us.",
  },
];

const benefits = [
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Convenient delivery right to your doorstep.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Shopping",
    description: "A simple and secure shopping experience.",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    description: "We are here to help with your shopping queries.",
  },
];

const About = () => {
  const [activeHero, setActiveHero] = useState(0);
  const [activeStory, setActiveStory] = useState(0);

  useEffect(() => {
    const heroTimer = setInterval(() => {
      setActiveHero((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    const storyTimer = setInterval(() => {
      setActiveStory((prev) => (prev + 1) % storyImages.length);
    }, 4000);

    return () => {
      clearInterval(heroTimer);
      clearInterval(storyTimer);
    };
  }, []);

  return (
    <main className="about-page">

      {/* ABOUT HERO AUTOMATIC CAROUSEL */}
      <section className="about-hero">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.title}
            className={`about-hero-slide ${
              activeHero === index ? "active" : ""
            }`}
            style={{ backgroundImage: `url("${slide.image}")` }}
          />
        ))}

        <div className="about-hero-overlay" />

        <div className="about-hero-content" key={activeHero}>
          <span>{heroSlides[activeHero].label}</span>
          <h1>{heroSlides[activeHero].title}</h1>
          <p>{heroSlides[activeHero].description}</p>
        </div>
      </section>

      {/* OUR STORY IMAGE CAROUSEL */}
      <section className="about-story container">
        <div className="about-story-image">
          {storyImages.map((image, index) => (
            <img
              key={image}
              src={image}
              alt={`ShopEase shopping collection ${index + 1}`}
              className={activeStory === index ? "active" : ""}
            />
          ))}

          <div className="about-story-controls">
            <button
              type="button"
              onClick={() =>
                setActiveStory(
                  (prev) =>
                    (prev - 1 + storyImages.length) % storyImages.length
                )
              }
              aria-label="Previous story image"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              onClick={() =>
                setActiveStory((prev) => (prev + 1) % storyImages.length)
              }
              aria-label="Next story image"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="about-story-dots">
            {storyImages.map((image, index) => (
              <button
                type="button"
                key={image}
                className={activeStory === index ? "active" : ""}
                onClick={() => setActiveStory(index)}
                aria-label={`Show story image ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="about-story-content">
          <span>OUR STORY</span>
          <h2>Making Everyday Shopping Better</h2>
          <p>
            ShopEase is designed to make online shopping
            simple, convenient and enjoyable.
          </p>
          <p>
            Our goal is to bring different product categories
            together in one place, helping customers discover
            products that suit their needs and lifestyle.
          </p>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="about-mission-section">
        <div className="container about-mission-grid">
          <div className="about-info-card">
            <Target size={35} />
            <h3>Our Mission</h3>
            <p>
              To provide a convenient shopping experience
              with accessible products and customer-focused service.
            </p>
          </div>

          <div className="about-info-card">
            <Eye size={35} />
            <h3>Our Vision</h3>
            <p>
              To create a trusted shopping destination
              where customers can discover products with confidence.
            </p>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="about-values container">
        <SectionHeading
          subtitle="WHAT WE BELIEVE"
          title="Our Core Values"
          description="The principles that guide the ShopEase experience."
        />

        <div className="about-values-grid">
          {values.map((item) => {
            const Icon = item.icon;

            return (
              <div className="about-value-card" key={item.title}>
                <Icon size={30} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* BENEFITS */}
      <section className="about-benefits">
        <div className="container">
          <SectionHeading
            subtitle="WHY SHOPEASE"
            title="Why Shop With Us?"
            description="A convenient experience designed around your needs."
          />

          <div className="about-benefits-grid">
            {benefits.map((item) => {
              const Icon = item.icon;

              return (
                <div className="about-benefit-card" key={item.title}>
                  <Icon size={30} />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </main>
  );
};

export default About;
