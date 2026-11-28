
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Heart,
  Star,
  Truck,
  ShieldCheck,
  Headphones,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import SectionHeading from "../../components/common/SectionHeading";
import Button from "../../components/ui/Button";

import "./Home.css";

const categories = [
  {
    name: "Fashion",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600",
  },
  {
    name: "Electronics",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600",
  },
  {
    name: "Accessories",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600",
  },
  {
    name: "Footwear",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
  },
  {
    name: "Home & Living",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600",
  },
  {
    name: "Beauty",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600",
  },
  {
    name: "Sports",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600",
  },
  {
    name: "Bags",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
  },
];

const products = [
  {
    id: 1,
    name: "Classic Everyday Sneakers",
    category: "Footwear",
    price: 2499,
    oldPrice: 3299,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    tag: "BESTSELLER",
  },
  {
    id: 2,
    name: "Premium Leather Handbag",
    category: "Accessories",
    price: 1899,
    oldPrice: 2499,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
    tag: "NEW",
  },
  {
    id: 3,
    name: "Modern Wireless Headphones",
    category: "Electronics",
    price: 3499,
    oldPrice: 4299,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    tag: "POPULAR",
  },
  {
    id: 4,
    name: "Minimal Classic Watch",
    category: "Accessories",
    price: 2799,
    oldPrice: 3599,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    tag: "TRENDING",
  },
  {
    id: 5,
    name: "Classic Everyday T-Shirt",
    category: "Fashion",
    price: 999,
    oldPrice: 1499,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
    tag: "NEW",
  },
  {
    id: 6,
    name: "Premium Smart Watch",
    category: "Electronics",
    price: 4999,
    oldPrice: 5999,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    tag: "POPULAR",
  },
  {
    id: 7,
    name: "Everyday Travel Backpack",
    category: "Bags",
    price: 2199,
    oldPrice: 2899,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    tag: "TRENDING",
  },
  {
    id: 8,
    name: "Premium Running Shoes",
    category: "Footwear",
    price: 3299,
    oldPrice: 4299,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    tag: "BESTSELLER",
  },
];

const testimonials = [
  {
    name: "Priya Sharma",
    text: "Amazing shopping experience! The product quality and packaging were excellent.",
    rating: 5,
  },
  {
    name: "Rahul Verma",
    text: "Easy to navigate, great products and smooth shopping experience. Highly recommended!",
    rating: 5,
  },
  {
    name: "Ananya Singh",
    text: "Loved the collection and premium designs. Definitely coming back for more.",
    rating: 5,
  },
];

const heroSlides = [
  {
    label: "THE NEW COLLECTION 2026",
    title: (
      <>
        Style That Speaks.
        <br />
        Quality That Lasts.
      </>
    ),
    description:
      "Discover thoughtfully selected products that bring style, quality and comfort into your everyday life.",
    button: "Explore Collection",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200",
    imageLabel: "NEW ARRIVALS",
    imageTitle: "Fresh Styles, Fresh Energy.",
  },
  {
    label: "TRENDING COLLECTION",
    title: (
      <>
        Discover Your
        <br />
        Perfect Style.
      </>
    ),
    description:
      "Explore modern fashion and premium products designed to make every moment special.",
    button: "Shop Trending",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200",
    imageLabel: "TRENDING NOW",
    imageTitle: "Style That Inspires.",
  },
  {
    label: "EXCLUSIVE DEALS",
    title: (
      <>
        Upgrade Your
        <br />
        Everyday Look.
      </>
    ),
    description:
      "Find your favourites from our exclusive collection with quality you can trust.",
    button: "Discover Deals",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200",
    imageLabel: "SPECIAL COLLECTION",
    imageTitle: "Your Style, Your Story.",
  },
];

const Home = () => {
  const [wishlist, setWishlist] = useState([]);
  const [activeSlide, setActiveSlide] = useState(0);

  const productTrackRef = useRef(null);

  const currentSlide = heroSlides[activeSlide];

  // Hero autoplay
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  // Product carousel autoplay
  useEffect(() => {
    const timer = setInterval(() => {
      const track = productTrackRef.current;

      if (!track) return;

      const card = track.querySelector(".home-product-card");

      if (!card) return;

      const gap = parseFloat(getComputedStyle(track).columnGap) || 20;
      const distance = card.getBoundingClientRect().width + gap;

      const atEnd =
        track.scrollLeft + track.clientWidth >= track.scrollWidth - 10;

      track.scrollTo({
        left: atEnd ? 0 : track.scrollLeft + distance,
        behavior: "smooth",
      });
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  const changeSlide = (direction) => {
    setActiveSlide(
      (prev) => (prev + direction + heroSlides.length) % heroSlides.length
    );
  };

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const scrollProducts = (direction) => {
    const track = productTrackRef.current;

    if (!track) return;

    const card = track.querySelector(".home-product-card");

    if (!card) return;

    const gap = parseFloat(getComputedStyle(track).columnGap) || 20;
    const distance = card.getBoundingClientRect().width + gap;

    track.scrollBy({
      left: direction * distance,
      behavior: "smooth",
    });
  };

  return (
    <main className="home-page">

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-content" key={activeSlide}>
          <span className="hero-label">{currentSlide.label}</span>

          <h1>{currentSlide.title}</h1>

          <p>{currentSlide.description}</p>

          <div className="hero-actions">
            <Link to="/shop">
              <Button variant="primary">
                {currentSlide.button} <ArrowRight size={17} />
              </Button>
            </Link>

            <Link to="/about" className="hero-secondary-link">
              Discover More <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="hero-stats">
            <div>
              <strong>10K+</strong>
              <span>Happy Customers</span>
            </div>

            <div>
              <strong>500+</strong>
              <span>Quality Products</span>
            </div>
          </div>
        </div>

        <div className="hero-image" key={`image-${activeSlide}`}>
          <img src={currentSlide.image} alt={currentSlide.imageTitle} />

          <div className="hero-image-card">
            <span>{currentSlide.imageLabel}</span>
            <strong>{currentSlide.imageTitle}</strong>
          </div>

          <div className="hero-controls">
            <button
              type="button"
              onClick={() => changeSlide(-1)}
              aria-label="Previous slide"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="hero-dots">
              {heroSlides.map((slide, index) => (
                <button
                  type="button"
                  key={index}
                  className={activeSlide === index ? "active" : ""}
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => changeSlide(1)}
              aria-label="Next slide"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="benefits-section container">
        <div className="benefit-item">
          <Truck size={25} />
          <div>
            <h3>Free Shipping</h3>
            <p>On orders above ₹999</p>
          </div>
        </div>

        <div className="benefit-item">
          <ShieldCheck size={25} />
          <div>
            <h3>Secure Shopping</h3>
            <p>Safe shopping experience</p>
          </div>
        </div>

        <div className="benefit-item">
          <Headphones size={25} />
          <div>
            <h3>Customer Support</h3>
            <p>We're here to help</p>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="category-section section-padding container">
        <SectionHeading
          subtitle="Explore Collections"
          title="Shop By Category"
          description="Find something you'll love from our carefully selected collections."
        />

        <div className="category-grid">
          {categories.map((category) => (
            <Link
              to={`/shop?category=${encodeURIComponent(category.name)}`}
              className="category-card"
              key={category.name}
            >
              <img src={category.image} alt={category.name} />

              <div className="category-overlay">
                <h3>{category.name}</h3>
                <span>
                  Explore <ArrowUpRight size={17} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="featured-section section-padding">
        <div className="container">
          <SectionHeading
            subtitle="Handpicked For You"
            title="Featured Products"
            description="Discover our popular picks, selected to make your everyday special."
          />

          <div className="featured-carousel">

            <button
              type="button"
              className="featured-carousel-btn featured-prev"
              onClick={() => scrollProducts(-1)}
              aria-label="Previous products"
            >
              <ChevronLeft size={22} />
            </button>

            <div className="product-grid" ref={productTrackRef}>
              {products.map((product) => (
                <article className="home-product-card" key={product.id}>
                  <div className="product-image-wrap">
                    <Link to={`/product/${product.id}`}>
                      <img src={product.image} alt={product.name} />
                    </Link>

                    <span className="product-tag">{product.tag}</span>

                    <button
                      type="button"
                      className={`product-wishlist ${
                        wishlist.includes(product.id) ? "wish-active" : ""
                      }`}
                      onClick={() => toggleWishlist(product.id)}
                      aria-label={`Toggle wishlist for ${product.name}`}
                    >
                      <Heart
                        size={19}
                        fill={
                          wishlist.includes(product.id)
                            ? "currentColor"
                            : "none"
                        }
                      />
                    </button>
                  </div>

                  <div className="home-product-info">
                    <span className="product-category">
                      {product.category}
                    </span>

                    <Link
                      to={`/product/${product.id}`}
                      className="product-name"
                    >
                      {product.name}
                    </Link>

                    <div className="product-rating">
                      <Star size={14} fill="currentColor" />
                      <span>{product.rating}</span>
                    </div>

                    <div className="product-price">
                      <strong>
                        ₹{product.price.toLocaleString("en-IN")}
                      </strong>

                      <del>
                        ₹{product.oldPrice.toLocaleString("en-IN")}
                      </del>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <button
              type="button"
              className="featured-carousel-btn featured-next"
              onClick={() => scrollProducts(1)}
              aria-label="Next products"
            >
              <ChevronRight size={22} />
            </button>

          </div>

          <div className="featured-footer">
            <Link to="/shop">
              <Button variant="outline">
                View All Products <ArrowRight size={17} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* PROMOTIONAL BANNER */}
      <section className="promo-section container">
        <div className="promo-content">
          <span>LIMITED TIME OFFER</span>

          <h2>Upgrade Your Style.</h2>

          <p>
            Discover premium collections with special prices. Your next
            favourite product is waiting.
          </p>

          <Link to="/shop">
            <Button variant="primary">
              Shop Now <ArrowRight size={17} />
            </Button>
          </Link>
        </div>

        <div className="promo-image">
          <img
            src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=900"
            alt="Premium fashion collection"
          />

          <div className="promo-discount">
            <strong>UP TO</strong>
            <span>40%</span>
            <strong>OFF</strong>
          </div>
        </div>
      </section>

      {/* CUSTOMER STORIES */}
      <section className="testimonial-section section-padding container">
        <SectionHeading
          subtitle="Customer Stories"
          title="What People Say"
          description="Real experiences from customers who shop with ShopEase."
        />

        <div className="testimonial-grid">
          {testimonials.map((review) => (
            <article className="testimonial-card" key={review.name}>
              <div className="testimonial-card-top">
                <div className="testimonial-stars">
                  {Array.from({ length: review.rating }).map((_, index) => (
                    <Star key={index} size={15} fill="currentColor" />
                  ))}
                </div>

                <span className="testimonial-quote">“</span>
              </div>

              <p className="testimonial-review">{review.text}</p>

              <div className="testimonial-author">
                <div className="author-avatar">
                  {review.name.charAt(0)}
                </div>

                <div className="testimonial-author-info">
                  <strong>{review.name}</strong>
                  <span>Verified Customer</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="newsletter-section home-newsletter-section">
        <div className="newsletter-content home-newsletter-content">

          <span className="home-newsletter-label">
            JOIN THE SHOPEASE COMMUNITY
          </span>

          <h2 className="home-newsletter-title">
            Get 10% Off Your First Order
          </h2>

          <p className="home-newsletter-description">
            Subscribe to our newsletter for updates, new arrivals and
            exclusive offers.
          </p>

          <form
            className="home-newsletter-form"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you for subscribing!");
              e.target.reset();
            }}
          >
            <input
              type="email"
              placeholder="Enter your email address"
              aria-label="Email address"
              autoComplete="email"
              required
            />

            <button type="submit">
              Subscribe
            </button>
          </form>

        </div>
      </section>

    </main>
  );
};

export default Home;
