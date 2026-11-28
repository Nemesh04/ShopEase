
import { SlidersHorizontal } from "lucide-react";
import "./ProductFilters.css";

const defaultCategories = [
  "All",
  "Fashion",
  "Electronics",
  "Accessories",
  "Footwear",
];

const ProductFilters = ({
  categories = defaultCategories,
  selectedCategory = "All",
  onCategoryChange,
  sortBy = "default",
  onSortChange,
}) => {
  return (
    <div className="product-filters">
      <div className="product-category-filters">
        {categories.map((category) => (
          <button
            type="button"
            key={category}
            className={
              selectedCategory === category ? "active-filter" : ""
            }
            onClick={() => onCategoryChange?.(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="product-sort">
        <SlidersHorizontal size={17} />

        <select
          value={sortBy}
          onChange={(e) => onSortChange?.(e.target.value)}
          aria-label="Sort products"
        >
          <option value="default">Default Sorting</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>
    </div>
  );
};

export default ProductFilters;
