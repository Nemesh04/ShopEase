
import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

import "./PageTransition.css";

const PageTransition = ({ children }) => {
  const location = useLocation();

  useLayoutEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [location.pathname, location.search]);

  return (
    <div key={location.pathname + location.search} className="page-transition">
      {children}
    </div>
  );
};

export default PageTransition;
