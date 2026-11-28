
import { useEffect, useRef } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";

import { StoreProvider, useStore } from "./context/StoreContext";

// Layout Components
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import PageTransition from "./components/common/PageTransition";

// Home and Shopping Pages
import Home from "./pages/home/Home";
import Shop from "./pages/shop/Shop";
import ProductDetails from "./pages/product-details/ProductDetails";
import Cart from "./pages/cart/Cart";
import Checkout from "./pages/checkout/Checkout";
import Wishlist from "./pages/wishlist/Wishlist";

// Authentication
import Auth from "./pages/auth/Auth";
import Profile from "./pages/other/Profile";

// Other Pages
import About from "./pages/other/About";
import Contact from "./pages/other/Contact";
import FAQ from "./pages/other/FAQ";
import Privacy from "./pages/other/Privacy";
import Terms from "./pages/other/Terms";
import Orders from "./pages/other/Orders";
import Notifications from "./pages/other/Notifications";
import NotFound from "./pages/other/NotFound";

/* ========================================
   REFRESH REDIRECT TO HOME
======================================== */

const RefreshToHome = () => {
  const navigate = useNavigate();
  const handled = useRef(false);

  useEffect(() => {
    if (handled.current) return;

    handled.current = true;

    const navigationEntry =
      performance.getEntriesByType("navigation")[0];

    const isBrowserRefresh =
      navigationEntry?.type === "reload";

    const currentPath = window.location.pathname;

    // Login aur Register refresh par open rahenge
    const allowedPaths = [
      "/",
      "/login",
      "/register",
    ];

    if (
      isBrowserRefresh &&
      !allowedPaths.includes(currentPath)
    ) {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  return null;
};

/* ========================================
   APP LAYOUT
======================================== */

const AppLayout = () => {
  const { cartCount, wishlistCount } = useStore();

  return (
    <>
      <RefreshToHome />

      <Navbar
        cartCount={cartCount}
        wishlistCount={wishlistCount}
      />

      <main>
        <PageTransition>
          <Routes>
            {/* Home */}
            <Route path="/" element={<Home />} />

            {/* Shopping */}
            <Route path="/shop" element={<Shop />} />

            <Route
              path="/product/:id"
              element={<ProductDetails />}
            />

            {/* Cart */}
            <Route path="/cart" element={<Cart />} />

            <Route
              path="/checkout"
              element={<Checkout />}
            />

            <Route
              path="/wishlist"
              element={<Wishlist />}
            />

            {/* Authentication */}
            <Route path="/login" element={<Auth />} />

            <Route path="/register" element={<Auth />} />

            <Route
              path="/profile"
              element={<Profile />}
            />

            {/* Other Pages */}
            <Route path="/about" element={<About />} />

            <Route path="/contact" element={<Contact />} />

            <Route path="/faq" element={<FAQ />} />

            <Route path="/privacy" element={<Privacy />} />

            <Route path="/terms" element={<Terms />} />

            <Route path="/orders" element={<Orders />} />

            <Route
              path="/notifications"
              element={<Notifications />}
            />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </PageTransition>
      </main>

      <Footer />
    </>
  );
};

/* ========================================
   MAIN APP
======================================== */

const App = () => {
  return (
    <StoreProvider>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </StoreProvider>
  );
};

export default App;
