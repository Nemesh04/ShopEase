
import "./ProductPrice.css";

const ProductPrice = ({ price, oldPrice }) => {
  const currentPrice = Number(price) || 0;
  const previousPrice = Number(oldPrice) || 0;

  const discount =
    previousPrice > currentPrice
      ? Math.round(
          ((previousPrice - currentPrice) / previousPrice) * 100
        )
      : 0;

  return (
    <div className="product-price">
      <div className="product-price-values">
        <strong>₹{currentPrice.toLocaleString("en-IN")}</strong>

        {previousPrice > currentPrice && (
          <del>₹{previousPrice.toLocaleString("en-IN")}</del>
        )}
      </div>

      {discount > 0 && (
        <span className="product-discount">
          {discount}% OFF
        </span>
      )}
    </div>
  );
};

export default ProductPrice;
