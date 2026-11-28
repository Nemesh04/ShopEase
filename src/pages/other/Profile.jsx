
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import {
  UserRound,
  Mail,
  LogOut,
  Save,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Settings,
  Phone,
  MapPin,
  Map,
  X,
} from "lucide-react";

import Button from "../../components/ui/Button";
import "./Profile.css";

const getCurrentUser = () => {
  try {
    return JSON.parse(localStorage.getItem("currentUser") || "null") || {};
  } catch {
    return {};
  }
};

const getInitialFormData = (user) => ({
  name: user.name || "",
  email: user.email || "",
  phone: user.phone || "",
  address: user.address || "",
  city: user.city || "",
  state: user.state || "",
  pincode: user.pincode || "",
});

const Profile = () => {
  const navigate = useNavigate();

  const [currentUser, setCurrentUser] = useState(getCurrentUser);

  const [formData, setFormData] = useState(() =>
    getInitialFormData(getCurrentUser())
  );

  const [popup, setPopup] = useState({
    show: false,
    type: "",
    title: "",
    text: "",
  });

  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // Automatically close popup
  useEffect(() => {
    if (!popup.show || isLoggingOut) return;

    const timer = setTimeout(() => {
      setPopup({
        show: false,
        type: "",
        title: "",
        text: "",
      });
    }, 3000);

    return () => clearTimeout(timer);
  }, [popup, isLoggingOut]);

  // Show popup
  const showPopup = (type, title, text) => {
    setPopup({
      show: true,
      type,
      title,
      text,
    });
  };

  // Close popup manually
  const closePopup = () => {
    if (isLoggingOut) return;

    setPopup({
      show: false,
      type: "",
      title: "",
      text: "",
    });
  };

  // Input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setPopup({
      show: false,
      type: "",
      title: "",
      text: "",
    });
  };

  // Save profile
  const handleSave = (e) => {
    e.preventDefault();

    const updatedData = {
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
      address: formData.address.trim(),
      city: formData.city.trim(),
      state: formData.state.trim(),
      pincode: formData.pincode.trim(),
    };

    // Required fields validation
    if (Object.values(updatedData).some((value) => !value)) {
      showPopup("error", "Missing Information", "Please fill all fields.");
      return;
    }

    // Name validation
    if (updatedData.name.length < 2) {
      showPopup("error", "Invalid Name", "Please enter a valid name.");
      return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(updatedData.email)) {
      showPopup(
        "error",
        "Invalid Email",
        "Please enter a valid email address."
      );
      return;
    }

    // Phone validation
    if (!/^[6-9]\d{9}$/.test(updatedData.phone)) {
      showPopup(
        "error",
        "Invalid Phone Number",
        "Please enter a valid 10-digit mobile number."
      );
      return;
    }

    // PIN validation
    if (!/^\d{6}$/.test(updatedData.pincode)) {
      showPopup(
        "error",
        "Invalid PIN Code",
        "Please enter a valid 6-digit PIN code."
      );
      return;
    }

    const oldEmail = (currentUser.email || "").trim().toLowerCase();

    if (!oldEmail) {
      showPopup(
        "error",
        "Session Expired",
        "Please login again to update your profile."
      );
      return;
    }

    try {
      const users = JSON.parse(
        localStorage.getItem("users") || "[]"
      );

      if (!Array.isArray(users)) {
        showPopup(
          "error",
          "Update Failed",
          "Unable to access user data."
        );
        return;
      }

      // Check duplicate email
      const emailExists = users.some(
        (user) =>
          user.email?.trim().toLowerCase() === updatedData.email &&
          user.email?.trim().toLowerCase() !== oldEmail
      );

      if (emailExists) {
        showPopup(
          "error",
          "Email Already Registered",
          "This email is already used by another account."
        );
        return;
      }

      // Check current user
      const userExists = users.some(
        (user) =>
          user.email?.trim().toLowerCase() === oldEmail
      );

      if (!userExists) {
        showPopup(
          "error",
          "Account Not Found",
          "Please login again to update your profile."
        );
        return;
      }

      // Update user while preserving password
      const updatedUsers = users.map((user) =>
        user.email?.trim().toLowerCase() === oldEmail
          ? {
              ...user,
              ...updatedData,
            }
          : user
      );

      const updatedUser = {
        ...currentUser,
        ...updatedData,
      };

      // Save updated information
      localStorage.setItem(
        "users",
        JSON.stringify(updatedUsers)
      );

      localStorage.setItem(
        "currentUser",
        JSON.stringify(updatedUser)
      );

      setCurrentUser(updatedUser);
      setFormData(getInitialFormData(updatedUser));

      showPopup(
        "success",
        "Profile Updated!",
        "Your profile has been updated successfully."
      );
    } catch (error) {
      console.error("Profile update error:", error);

      showPopup(
        "error",
        "Something Went Wrong",
        "Unable to save changes. Please try again."
      );
    }
  };

  // Logout
  const handleLogout = () => {
    setIsLoggingOut(true);

    showPopup(
      "success",
      "Logged Out Successfully!",
      "You have been logged out of your account."
    );

    setTimeout(() => {
      localStorage.removeItem("currentUser");
      navigate("/login", { replace: true });
    }, 1600);
  };

  // Guest screen
  if (!currentUser.email) {
    return (
      <main className="profile-guest">
        <div className="profile-guest-icon">
          <UserRound size={38} />
        </div>

        <span>ACCOUNT ACCESS</span>

        <h2>Please Login First</h2>

        <p>
          Login to access your personal profile and account settings.
        </p>

        <Link to="/login" className="profile-login-btn">
          Login Now
          <ArrowRight size={17} />
        </Link>
      </main>
    );
  }

  return (
    <main className="profile-page">
      <div className="container">

        {/* SUCCESS / ERROR POPUP */}
        {popup.show && (
          <div
            className="profile-popup-overlay"
            role="presentation"
          >
            <div
              className={`profile-popup ${popup.type}`}
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="profile-popup-title"
            >
              <button
                type="button"
                className="profile-popup-close"
                onClick={closePopup}
                disabled={isLoggingOut}
                aria-label="Close popup"
              >
                <X size={19} />
              </button>

              <div className="profile-popup-icon">
                {popup.type === "success" ? (
                  <CheckCircle2 size={34} />
                ) : (
                  <AlertCircle size={34} />
                )}
              </div>

              <h3 id="profile-popup-title">
                {popup.title}
              </h3>

              <p>{popup.text}</p>

              {isLoggingOut && (
                <span className="profile-popup-loading">
                  Redirecting to login...
                </span>
              )}
            </div>
          </div>
        )}

        {/* PAGE HEADING */}
        <div className="profile-heading">
          <div className="profile-heading-icon">
            <Settings size={22} />
          </div>

          <div>
            <span>ACCOUNT SETTINGS</span>
            <h1>My Profile</h1>
            <p>
              Manage your personal information and account details.
            </p>
          </div>
        </div>

        {/* PROFILE LAYOUT */}
        <div className="profile-layout">

          {/* SIDEBAR */}
          <aside className="profile-sidebar">
            <div className="profile-avatar-wrapper">
              <div className="profile-avatar">
                <UserRound size={42} />
              </div>

              <span className="profile-avatar-status"></span>
            </div>

            <span className="profile-member-label">
              SHOPEASE MEMBER
            </span>

            <h3>{formData.name}</h3>

            <p className="profile-sidebar-email">
              {formData.email}
            </p>

            <div className="profile-sidebar-divider"></div>

            <div className="profile-account-info">
              <div>
                <ShieldCheck size={17} />
                <span>Account Information</span>
              </div>

              <p>
                Your account details are managed here.
              </p>
            </div>

            <button
              type="button"
              className="profile-logout-btn"
              onClick={handleLogout}
              disabled={isLoggingOut}
            >
              <LogOut size={17} />
              {isLoggingOut ? "Logging Out..." : "Logout from Account"}
            </button>
          </aside>

          {/* MAIN CONTENT */}
          <section className="profile-content">
            <div className="profile-content-heading">
              <div>
                <span>PERSONAL DETAILS</span>
                <h2>Personal Information</h2>
                <p>
                  Update your account and delivery details below.
                </p>
              </div>

              <div className="profile-content-icon">
                <UserRound size={23} />
              </div>
            </div>

            <div className="profile-form-divider"></div>

            <form onSubmit={handleSave}>

              {/* FULL NAME */}
              <div className="profile-field">
                <label htmlFor="profile-name">Full Name</label>

                <div className="profile-input-wrapper">
                  <UserRound size={19} />

                  <input
                    id="profile-name"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    maxLength="60"
                    autoComplete="name"
                    required
                  />
                </div>
              </div>

              {/* EMAIL */}
              <div className="profile-field">
                <label htmlFor="profile-email">Email Address</label>

                <div className="profile-input-wrapper">
                  <Mail size={19} />

                  <input
                    id="profile-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              {/* PHONE */}
              <div className="profile-field">
                <label htmlFor="profile-phone">Phone Number</label>

                <div className="profile-input-wrapper">
                  <Phone size={19} />

                  <input
                    id="profile-phone"
                    type="tel"
                    name="phone"
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={handleChange}
                    maxLength="10"
                    pattern="[6-9][0-9]{9}"
                    inputMode="numeric"
                    autoComplete="tel"
                    required
                  />
                </div>
              </div>

              {/* FULL ADDRESS */}
              <div className="profile-field">
                <label htmlFor="profile-address">Full Address</label>

                <div className="profile-input-wrapper profile-textarea-wrapper">
                  <MapPin size={19} />

                  <textarea
                    id="profile-address"
                    name="address"
                    placeholder="House number, street, area..."
                    value={formData.address}
                    onChange={handleChange}
                    rows="3"
                    maxLength="250"
                    autoComplete="street-address"
                    required
                  />
                </div>
              </div>

              {/* CITY */}
              <div className="profile-field">
                <label htmlFor="profile-city">City</label>

                <div className="profile-input-wrapper">
                  <Map size={19} />

                  <input
                    id="profile-city"
                    type="text"
                    name="city"
                    placeholder="Enter your city"
                    value={formData.city}
                    onChange={handleChange}
                    autoComplete="address-level2"
                    required
                  />
                </div>
              </div>

              {/* STATE */}
              <div className="profile-field">
                <label htmlFor="profile-state">State</label>

                <div className="profile-input-wrapper">
                  <Map size={19} />

                  <input
                    id="profile-state"
                    type="text"
                    name="state"
                    placeholder="Enter your state"
                    value={formData.state}
                    onChange={handleChange}
                    autoComplete="address-level1"
                    required
                  />
                </div>
              </div>

              {/* PIN CODE */}
              <div className="profile-field">
                <label htmlFor="profile-pincode">PIN Code</label>

                <div className="profile-input-wrapper">
                  <MapPin size={19} />

                  <input
                    id="profile-pincode"
                    type="text"
                    name="pincode"
                    placeholder="6-digit PIN code"
                    value={formData.pincode}
                    onChange={handleChange}
                    maxLength="6"
                    pattern="[0-9]{6}"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    required
                  />
                </div>
              </div>

              {/* FORM FOOTER */}
              <div className="profile-form-footer">
                <p>
                  <ShieldCheck size={15} />
                  Your changes are saved in this browser.
                </p>

                <Button type="submit">
                  <Save size={17} />
                  Save Changes
                </Button>
              </div>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
};

export default Profile;
