
import { Link } from "react-router-dom";
import { SearchX, ArrowLeft, House } from "lucide-react";

import "./NotFound.css";

const NotFound = () => {
  return (
    <main className="notfound-page">
      <div className="notfound-bg-circle notfound-circle-one"></div>
      <div className="notfound-bg-circle notfound-circle-two"></div>

      <div className="notfound-content">
        <div className="notfound-icon">
          <SearchX size={48} />
        </div>

        <span className="notfound-label">
          OOPS! PAGE NOT FOUND
        </span>

        <h1>404</h1>

        <div className="notfound-divider">
          <span></span>
        </div>

        <h2>Something Went Wrong</h2>

        <p>
          The page you're looking for doesn't exist or may have
          been moved. Let's get you back on track.
        </p>

        <div className="notfound-actions">
          <Link to="/" className="notfound-home">
            <House size={17} />
            Back to Home
          </Link>

          <button
            type="button"
            onClick={() => window.history.back()}
          >
            <ArrowLeft size={17} />
            Go Back
          </button>
        </div>

        <div className="notfound-footer">
          <span>SHOP</span>
          <span className="notfound-footer-dot">•</span>
          <span>EXPLORE</span>
          <span className="notfound-footer-dot">•</span>
          <span>ENJOY</span>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
