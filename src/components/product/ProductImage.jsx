
import "./ProductImage.css";

const ProductImage = ({ image, name, tag }) => {
  return (
    <div className="product-image-wrapper">
      <img
        src={image}
        alt={name}
        className="product-image"
        loading="lazy"
      />

      {tag && <span className="product-image-tag">{tag}</span>}
    </div>
  );
};

export default ProductImage;
