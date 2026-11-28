
import { useEffect, useMemo, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import {
  Star,
  SlidersHorizontal,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import products from "../../data/products";
import ProductActions from "../../components/product/ProductActions";
import { useStore } from "../../context/StoreContext";

import "./Shop.css";

const shopSlides = [
  {
    subtitle: "OUR COLLECTION",
    title: "Explore All Products",
    description:
      "Discover quality products selected for your everyday lifestyle.",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600",
    label: "CURATED FOR YOUR STYLE",
  },
  {
    subtitle: "TRENDING COLLECTION",
    title: "Find Your Perfect Style",
    description:
      "Explore trending fashion, premium accessories and everyday essentials.",
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?w=1600",
    label: "DISCOVER WHAT'S NEW",
  },
  {
    subtitle: "EXCLUSIVE COLLECTION",
    title: "Style Meets Quality",
    description:
      "Shop thoughtfully selected products that make every moment special.",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600",
    label: "MADE FOR EVERYDAY",
  },
];

const categories = [
  "All",
  "Fashion",
  "Electronics",
  "Accessories",
  "Footwear",
];

const Shop = () => {
  const [searchParams] = useSearchParams();
  const { addToCart, toggleWishlist, isWishlisted } = useStore();

  const [category, setCategory] = useState(
    searchParams.get("category") || "All"
  );
  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );

  const [sort, setSort] = useState("default");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [rating, setRating] = useState("all");
  const [activeSlide, setActiveSlide] = useState(0);

  const currentSlide = shopSlides[activeSlide];

  // Banner automatic carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % shopSlides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index) => {
    setActiveSlide((index + shopSlides.length) % shopSlides.length);
  };

  // Sync URL parameters
  useEffect(() => {
    const urlCategory = searchParams.get("category") || "All";
    const urlSearch = searchParams.get("search") || "";

    setCategory(
      categories.includes(urlCategory) ? urlCategory : "All"
    );
    setSearch(urlSearch);
  }, [searchParams]);

  // Product filtering and sorting
  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const searchText = search.trim().toLowerCase();

      const searchableText = [
        product.name,
        product.category,
        product.description,
        product.tag,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchableText.includes(searchText);
      const matchesCategory =
        category === "All" || product.category === category;

      const matchesMinPrice =
        minPrice === "" || Number(product.price) >= Number(minPrice);

      const matchesMaxPrice =
        maxPrice === "" || Number(product.price) <= Number(maxPrice);

      const matchesRating =
        rating === "all" || Number(product.rating) >= Number(rating);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesMinPrice &&
        matchesMaxPrice &&
        matchesRating
      );
    });

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [category, search, sort, minPrice, maxPrice, rating]);

  const clearFilters = () => {
    setCategory("All");
    setSearch("");
    setSort("default");
    setMinPrice("");
    setMaxPrice("");
    setRating("all");
  };

  const hasActiveFilters =
    category !== "All" ||
    search.trim() !== "" ||
    minPrice !== "" ||
    maxPrice !== "" ||
    rating !== "all" ||
    sort !== "default";

  const invalidPriceRange =
    minPrice !== "" &&
    maxPrice !== "" &&
    Number(minPrice) > Number(maxPrice);

  return (
    <main className="shop-page">

      {/* HERO BANNER */}
      <section className="shop-header">

        <div
          className="shop-banner-image"
          key={`image-${activeSlide}`}
        >
          <img src={currentSlide.image} alt={currentSlide.title} />
        </div>

        <div className="shop-banner-overlay"></div>

        <div
          className="shop-banner-content"
          key={`content-${activeSlide}`}
        >
          <span className="shop-banner-subtitle">
            {currentSlide.subtitle}
          </span>

          <h1>{currentSlide.title}</h1>

          <p>{currentSlide.description}</p>

          <span className="shop-banner-label">
            {currentSlide.label}
          </span>
        </div>

        {/* BANNER CONTROLS */}
        <div className="shop-banner-controls">

          <button
            type="button"
            onClick={() => goToSlide(activeSlide - 1)}
            aria-label="Previous slide"
          >
            <ChevronLeft size={19} />
          </button>

          <div className="shop-banner-dots">
            {shopSlides.map((slide, index) => (
              <button
                type="button"
                key={slide.title}
                className={activeSlide === index ? "active" : ""}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={activeSlide === index ? "true" : undefined}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => goToSlide(activeSlide + 1)}
            aria-label="Next slide"
          >
            <ChevronRight size={19} />
          </button>

        </div>
      </section>

      {/* SHOP CONTENT */}
      <section className="shop-content container">

        {/* TOOLBAR */}
        <div className="shop-toolbar">

          <div className="shop-search">
            <input
              type="search"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search products"
            />
          </div>

          <div className="shop-sort">
            <SlidersHorizontal size={17} />

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort products"
            >
              <option value="default">Default Sorting</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

        </div>

        {/* PRODUCT LAYOUT */}
        <div className="shop-layout">

          {/* SIDEBAR */}
          <aside className="shop-sidebar">

            <div className="shop-filter-heading">
              <h3>Filters</h3>

              {hasActiveFilters && (
                <button type="button" onClick={clearFilters}>
                  Clear All
                </button>
              )}
            </div>

            {/* CATEGORIES */}
            <div className="shop-filter-group">
              <h4>Categories</h4>

              {categories.map((item) => {
                const count =
                  item === "All"
                    ? products.length
                    : products.filter(
                        (product) => product.category === item
                      ).length;

                return (
                  <button
                    type="button"
                    key={item}
                    className={
                      category === item ? "active-category" : ""
                    }
                    onClick={() => setCategory(item)}
                  >
                    <span>{item}</span>
                    <span className="shop-category-count">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* PRICE */}
            <div className="shop-filter-group">
              <h4>Price Range</h4>

              <div className="shop-price-inputs">
                <input
                  type="number"
                  min="0"
                  placeholder="Min ₹"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  aria-label="Minimum price"
                />

                <input
                  type="number"
                  min="0"
                  placeholder="Max ₹"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  aria-label="Maximum price"
                />
              </div>

              {invalidPriceRange && (
                <p className="shop-filter-error">
                  Maximum price must be greater than minimum price.
                </p>
              )}
            </div>

            {/* RATING */}
            <div className="shop-filter-group">
              <h4>Customer Rating</h4>

              <select
                className="shop-rating-select"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                aria-label="Filter by rating"
              >
                <option value="all">All Ratings</option>
                <option value="3">3★ & Above</option>
                <option value="4">4★ & Above</option>
                <option value="4.5">4.5★ & Above</option>
              </select>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                className="shop-clear-mobile"
                onClick={clearFilters}
              >
                <X size={15} />
                Clear All Filters
              </button>
            )}

          </aside>

          {/* PRODUCTS AREA */}
          <div className="shop-products-area">

            <div className="shop-result-count">
              <p>
                Showing <strong>{filteredProducts.length}</strong> of{" "}
                <strong>{products.length}</strong> products
              </p>

              {category !== "All" && (
                <span className="shop-active-category">
                  {category}
                </span>
              )}
            </div>

            {filteredProducts.length > 0 && !invalidPriceRange ? (

              <div className="shop-product-grid">

                {filteredProducts.map((product) => (

                  <article
                    className="shop-product-card"
                    key={product.id}
                  >

                    {/* IMAGE */}
                    <div className="shop-product-image">

                      <Link to={`/product/${product.id}`}>
                        <img
                          src={product.image}
                          alt={product.name}
                          loading="lazy"
                        />
                      </Link>

                      {product.tag && (
                        <span className="shop-product-tag">
                          {product.tag}
                        </span>
                      )}

                      {/* WISHLIST */}
                      <button
                        type="button"
                        className={`shop-wishlist ${
                          isWishlisted(product.id) ? "active" : ""
                        }`}
                        onClick={() => toggleWishlist(product)}
                        aria-label={
                          isWishlisted(product.id)
                            ? "Remove from wishlist"
                            : "Add to wishlist"
                        }
                      >
                        <span>
                          {isWishlisted(product.id) ? "♥" : "♡"}
                        </span>
                      </button>

                    </div>

                    {/* INFORMATION */}
                    <div className="shop-product-info">

                      <span className="shop-product-category">
                        {product.category}
                      </span>

                      <Link
                        to={`/product/${product.id}`}
                        className="shop-product-name"
                      >
                        {product.name}
                      </Link>

                      {/* RATING */}
                      <div className="shop-product-rating">
                        <Star size={13} fill="currentColor" />
                        <span>{product.rating}</span>
                      </div>

                      {/* PRICE */}
                      <div className="shop-product-price">
                        <strong>
                          ₹{Number(product.price).toLocaleString("en-IN")}
                        </strong>

                        {product.oldPrice && (
                          <del>
                            ₹{Number(product.oldPrice).toLocaleString("en-IN")}
                          </del>
                        )}
                      </div>

                      {/* ACTIONS */}
                      <ProductActions
                        onAddToCart={() => addToCart(product)}
                        onToggleWishlist={() => toggleWishlist(product)}
                        isWishlisted={isWishlisted(product.id)}
                      />

                    </div>

                  </article>

                ))}

              </div>

            ) : (

              <div className="shop-empty">
                <h3>No Products Found</h3>

                <p>
                  Try changing your search or filter settings.
                </p>

                <button type="button" onClick={clearFilters}>
                  Clear All Filters
                </button>
              </div>

            )}

          </div>

        </div>

      </section>
    </main>
  );
};

export default Shop;
