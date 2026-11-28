
import {
  ShieldCheck,
  UserRound,
  Lock,
  Database,
  Cookie,
  Mail,
} from "lucide-react";

import SectionHeading from "../../components/common/SectionHeading";
import "./Privacy.css";

const privacySections = [
  {
    icon: <UserRound size={23} />,
    title: "1. Information We Collect",
    text: "When you use ShopEase, you may provide information such as your name, email address, phone number and delivery address.",
  },
  {
    icon: <Database size={23} />,
    title: "2. How We Use Your Information",
    text: "Information may be used to manage demo accounts, display order details, improve the shopping experience and respond to customer enquiries.",
  },
  {
    icon: <Lock size={23} />,
    title: "3. Data Protection",
    text: "We aim to protect user information. This frontend demonstration does not include a secure backend or production-grade data protection system.",
  },
  {
    icon: <Cookie size={23} />,
    title: "4. Cookies and Local Storage",
    text: "This demo application uses browser Local Storage to maintain features such as cart items, wishlist and demo account information.",
  },
  {
    icon: <ShieldCheck size={23} />,
    title: "5. Third-Party Services",
    text: "Some product images and fonts may be loaded from third-party services. Their use may be subject to the respective provider's privacy policies.",
  },
  {
    icon: <Mail size={23} />,
    title: "6. Contact Us",
    text: "If you have questions about this Privacy Policy, you can contact us through the Contact page.",
  },
];

const Privacy = () => {
  return (
    <main className="privacy-page">
      <section className="privacy-hero">
        <div className="privacy-hero-icon">
          <ShieldCheck size={34} />
        </div>

        <span>YOUR PRIVACY MATTERS</span>

        <h1>Privacy Policy</h1>

        <p>
          Learn how ShopEase handles information while you
          explore our shopping experience.
        </p>

        <small>Last Updated: November 2026</small>
      </section>

      <section className="privacy-content">
        <SectionHeading
          subtitle="PRIVACY & SECURITY"
          title="Your Information Matters"
          description="Please read the following information to understand how this demo application handles your data."
        />

        <div className="privacy-intro">
          Welcome to ShopEase. This Privacy Policy explains the
          information used by our demonstration shopping application.
          By using the application, you acknowledge these practices.
        </div>

        <div className="privacy-sections">
          {privacySections.map((section, index) => (
            <article className="privacy-card" key={index}>
              <div className="privacy-card-icon">
                {section.icon}
              </div>

              <div className="privacy-card-content">
                <h2>{section.title}</h2>
                <p>{section.text}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="privacy-notice">
          <ShieldCheck size={24} />

          <div>
            <h3>Important Demo Notice</h3>

            <p>
              ShopEase is currently a frontend-only demonstration
              project. Do not enter real passwords, payment details
              or other sensitive personal information.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Privacy;
