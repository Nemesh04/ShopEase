
import "./SectionHeading.css";

const SectionHeading = ({
  subtitle,
  title,
  description,
  align = "center",
  className = "",
  size = "default",
}) => {
  return (
    <div
      className={`section-heading heading-${align} heading-${size} ${className}`}
    >
      {subtitle && (
        <span className="section-subtitle">
          <span className="subtitle-line"></span>
          {subtitle}
          <span className="subtitle-line"></span>
        </span>
      )}

      {title && <h2>{title}</h2>}

      {description && <p>{description}</p>}
    </div>
  );
};

export default SectionHeading;
