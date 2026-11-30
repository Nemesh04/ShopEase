
import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

import {
  UserRound,
  Mail,
  LockKeyhole,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Phone,
  MapPin,
} from "lucide-react";

import Button from "../../components/ui/Button";
import SectionHeading from "../../components/common/SectionHeading";

import {
  validateEmail,
  validatePassword,
  validateName,
} from "../../utils/validation";

import "./Auth.css";

const Auth = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [isRegister, setIsRegister] = useState(
    location.pathname === "/register"
  );

  const [toast, setToast] = useState({
    show: false,
    type: "",
    message: "",
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  // Update Login/Register mode when URL changes
  useEffect(() => {
    setIsRegister(location.pathname === "/register");

    setToast({
      show: false,
      type: "",
      message: "",
    });
  }, [location.pathname]);

  // Automatically hide toast
  useEffect(() => {
    if (!toast.show) return;

    const timer = setTimeout(() => {
      setToast({
        show: false,
        type: "",
        message: "",
      });
    }, 2500);

    return () => clearTimeout(timer);
  }, [toast]);

  // Show notification
  const showToast = (type, message) => {
    setToast({
      show: true,
      type,
      message,
    });
  };

  // Input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setToast({
      show: false,
      type: "",
      message: "",
    });
  };

  // Login / Register submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim().toLowerCase();
    const password = formData.password;

    // Name validation
    if (isRegister && !validateName(name)) {
      showToast(
        "error",
        "Please enter a valid name (minimum 2 characters)."
      );
      return;
    }

    // Email validation
    if (!validateEmail(email)) {
      showToast("error", "Please enter a valid email address.");
      return;
    }

    // Password validation
    if (!validatePassword(password)) {
      showToast(
        "error",
        "Password must contain at least 6 characters."
      );
      return;
    }

    // Registration details validation
    if (isRegister) {
      const phone = formData.phone.trim();
      const address = formData.address.trim();
      const city = formData.city.trim();
      const state = formData.state.trim();
      const pincode = formData.pincode.trim();

      if (!/^[6-9]\d{9}$/.test(phone)) {
        showToast(
          "error",
          "Please enter a valid 10-digit mobile number."
        );
        return;
      }

      if (!address || !city || !state) {
        showToast(
          "error",
          "Please complete your delivery address."
        );
        return;
      }

      if (!/^\d{6}$/.test(pincode)) {
        showToast(
          "error",
          "Please enter a valid 6-digit PIN code."
        );
        return;
      }
    }

    try {
      const users = JSON.parse(
        localStorage.getItem("users") || "[]"
      );

      if (!Array.isArray(users)) {
        showToast("error", "Unable to access user data.");
        return;
      }

      // REGISTER
      if (isRegister) {
        const existingUser = users.find(
          (user) =>
            user.email?.trim().toLowerCase() === email
        );

        if (existingUser) {
          showToast(
            "error",
            "This email is already registered."
          );
          return;
        }

        const newUser = {
          name,
          email,
          password,
          phone: formData.phone.trim(),
          address: formData.address.trim(),
          city: formData.city.trim(),
          state: formData.state.trim(),
          pincode: formData.pincode.trim(),
        };

        localStorage.setItem(
          "users",
          JSON.stringify([...users, newUser])
        );

        // Do not save password in currentUser
        const { password: savedPassword, ...userProfile } =
          newUser;

        localStorage.setItem(
          "currentUser",
          JSON.stringify(userProfile)
        );

        showToast(
          "success",
          "Account created successfully!"
        );

        setTimeout(() => {
          navigate("/profile");
        }, 1500);
      }

      // LOGIN
      else {
        const user = users.find(
          (item) =>
            item.email?.trim().toLowerCase() === email &&
            item.password === password
        );

        if (!user) {
          showToast(
            "error",
            "Invalid email or password."
          );
          return;
        }

        // Do not save password in currentUser
        const { password: savedPassword, ...userProfile } =
          user;

        localStorage.setItem(
          "currentUser",
          JSON.stringify(userProfile)
        );

        showToast(
          "success",
          "Successfully logged in!"
        );

        setTimeout(() => {
          navigate("/profile");
        }, 1500);
      }
    } catch (error) {
      showToast(
        "error",
        "Something went wrong. Please try again."
      );
    }
  };

  // Switch Login / Register
  const switchMode = (registerMode) => {
    setFormData({
      name: "",
      email: formData.email,
      password: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
    });

    setToast({
      show: false,
      type: "",
      message: "",
    });

    navigate(registerMode ? "/register" : "/login");
  };

  return (
    <main className="auth-page">

      {/* CENTER POPUP */}
      {toast.show && (
        <div
          className={`auth-toast ${toast.type}`}
          role="alert"
          aria-live="assertive"
        >
          {toast.type === "success" ? (
            <CheckCircle2 size={25} />
          ) : (
            <XCircle size={25} />
          )}

          <span>{toast.message}</span>
        </div>
      )}

      <div className="auth-container">

        {/* LEFT VISUAL SECTION */}
        <div className="auth-visual">
          <div className="auth-visual-content">

            <SectionHeading
              subtitle="WELCOME TO SHOPEASE"
              title="Style that speaks. Quality that lasts."
              description="Discover products that match your lifestyle. Enjoy a simple and premium shopping experience."
              align="left"
              className="auth-visual-heading"
            />

          </div>
        </div>

        {/* RIGHT FORM SECTION */}
        <div className="auth-form-wrapper">

          <div className="auth-form-heading">
            <span>YOUR ACCOUNT</span>

            <h2>
              {isRegister ? "Create Account" : "Welcome Back"}
            </h2>

            <p>
              {isRegister
                ? "Create an account to get started."
                : "Sign in to continue shopping with us."}
            </p>
          </div>

          {/* LOGIN / REGISTER TABS */}
          <div className="auth-tabs">
            <button
              type="button"
              className={!isRegister ? "active" : ""}
              onClick={() => switchMode(false)}
            >
              Login
            </button>

            <button
              type="button"
              className={isRegister ? "active" : ""}
              onClick={() => switchMode(true)}
            >
              Register
            </button>
          </div>

          {/* AUTH FORM */}
          <form
            className="auth-form"
            onSubmit={handleSubmit}
          >

            {/* FULL NAME */}
            {isRegister && (
              <div className="auth-field">
                <label htmlFor="auth-name">
                  Full Name
                </label>

                <div className="auth-input">
                  <UserRound size={18} />

                  <input
                    id="auth-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    maxLength="60"
                    autoComplete="name"
                    required
                  />
                </div>
              </div>
            )}

            {/* EMAIL */}
            <div className="auth-field">
              <label htmlFor="auth-email">
                Email Address
              </label>

              <div className="auth-input">
                <Mail size={18} />

                <input
                  id="auth-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div className="auth-field">
              <label htmlFor="auth-password">
                Password
              </label>

              <div className="auth-input">
                <LockKeyhole size={18} />

                <input
                  id="auth-password"
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  minLength="6"
                  autoComplete={
                    isRegister
                      ? "new-password"
                      : "current-password"
                  }
                  required
                />
              </div>
            </div>

            {/* REGISTRATION DELIVERY DETAILS */}
            {isRegister && (
              <>
                {/* PHONE */}
                <div className="auth-field">
                  <label htmlFor="auth-phone">
                    Phone Number
                  </label>

                  <div className="auth-input">
                    <Phone size={18} />

                    <input
                      id="auth-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="10-digit mobile number"
                      maxLength="10"
                      pattern="[6-9][0-9]{9}"
                      inputMode="numeric"
                      autoComplete="tel"
                      required
                    />
                  </div>
                </div>

                {/* ADDRESS */}
                <div className="auth-field">
                  <label htmlFor="auth-address">
                    Full Address
                  </label>

                  <div className="auth-input">
                    <MapPin size={18} />

                    <textarea
                      id="auth-address"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="House number, street, area..."
                      maxLength="250"
                      rows="3"
                      autoComplete="street-address"
                      required
                    />
                  </div>
                </div>

                {/* CITY */}
                <div className="auth-field">
                  <label htmlFor="auth-city">
                    City
                  </label>

                  <div className="auth-input">
                    <input
                      id="auth-city"
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="Enter city"
                      autoComplete="address-level2"
                      required
                    />
                  </div>
                </div>

                {/* STATE */}
                <div className="auth-field">
                  <label htmlFor="auth-state">
                    State
                  </label>

                  <div className="auth-input">
                    <input
                      id="auth-state"
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      placeholder="Enter state"
                      autoComplete="address-level1"
                      required
                    />
                  </div>
                </div>

                {/* PIN CODE */}
                <div className="auth-field">
                  <label htmlFor="auth-pincode">
                    PIN Code
                  </label>

                  <div className="auth-input">
                    <input
                      id="auth-pincode"
                      type="text"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleChange}
                      placeholder="6-digit PIN code"
                      maxLength="6"
                      pattern="[0-9]{6}"
                      inputMode="numeric"
                      autoComplete="postal-code"
                      required
                    />
                  </div>
                </div>
              </>
            )}

            {/* SUBMIT */}
            <Button
              type="submit"
              className="auth-submit"
            >
              {isRegister ? "Create Account" : "Login"}
              <ArrowRight size={17} />
            </Button>

          </form>

          {/* BOTTOM SWITCH */}
          <p className="auth-bottom-text">
            {isRegister
              ? "Already have an account?"
              : "Don't have an account?"}

            <button
              type="button"
              onClick={() => switchMode(!isRegister)}
            >
              {isRegister ? "Login" : "Register"}
            </button>
          </p>

          <Link to="/" className="auth-home-link">
            Back to Home
          </Link>

        </div>
      </div>
    </main>
  );
};

export default Auth;
