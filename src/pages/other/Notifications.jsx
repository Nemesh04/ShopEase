
import { useEffect, useState } from "react";
import {
  Bell,
  Package,
  Tag,
  Info,
  CheckCheck,
  Trash2,
  ShoppingBag,
  Sparkles,
  Check,
} from "lucide-react";

import "./Notifications.css";

const initialNotifications = [
  {
    id: 1,
    title: "Welcome to ShopEase!",
    message: "Thank you for joining us. Explore our latest collection.",
    type: "info",
    time: "Just now",
    unread: true,
  },
  {
    id: 2,
    title: "New Collection Available",
    message: "Discover exciting products in our latest collection.",
    type: "offer",
    time: "2 hours ago",
    unread: true,
  },
  {
    id: 3,
    title: "Shopping Made Easy",
    message: "Add your favourite products to your wishlist.",
    type: "order",
    time: "Yesterday",
    unread: false,
  },
];

const getStorageKey = () => {
  try {
    const user = JSON.parse(
      localStorage.getItem("currentUser") || "null"
    );

    return `notifications_${
      user?.email?.trim().toLowerCase() || "guest"
    }`;
  } catch {
    return "notifications_guest";
  }
};

const Notifications = () => {
  const [notifications, setNotifications] = useState(() => {
    try {
      const saved = localStorage.getItem(getStorageKey());

      if (saved !== null) {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : initialNotifications;
      }

      return initialNotifications;
    } catch {
      return initialNotifications;
    }
  });

  const saveNotifications = (updatedNotifications) => {
    try {
      localStorage.setItem(
        getStorageKey(),
        JSON.stringify(updatedNotifications)
      );

      setNotifications(updatedNotifications);
    } catch {
      console.error("Unable to save notifications.");
    }
  };

  // Mark all notifications as read
  const markAllRead = () => {
    const updated = notifications.map((item) => ({
      ...item,
      unread: false,
    }));

    saveNotifications(updated);
  };

  // Mark individual notification as read
  const markAsRead = (id) => {
    const updated = notifications.map((item) =>
      item.id === id ? { ...item, unread: false } : item
    );

    saveNotifications(updated);
  };

  // Delete notification
  const deleteNotification = (id) => {
    const updated = notifications.filter((item) => item.id !== id);

    saveNotifications(updated);
  };

  const unreadCount = notifications.filter(
    (item) => item.unread
  ).length;

  const getIcon = (type) => {
    if (type === "offer") return <Tag size={21} />;
    if (type === "order") return <Package size={21} />;

    return <Info size={21} />;
  };

  const getTypeLabel = (type) => {
    if (type === "offer") return "SPECIAL OFFER";
    if (type === "order") return "ORDER UPDATE";

    return "GENERAL";
  };

  return (
    <main className="notifications-page">
      <div className="notifications-container">

        {/* PAGE HEADING */}
        <div className="notifications-heading">

          <div>
            <span className="notifications-eyebrow">
              STAY UPDATED
            </span>

            <h1>Notifications</h1>

            <p>
              Keep track of your latest updates and activities.
            </p>
          </div>

          <div className="notifications-heading-icon">
            <Bell size={30} strokeWidth={1.5} />

            {unreadCount > 0 && (
              <span className="notifications-heading-badge">
                {unreadCount}
              </span>
            )}
          </div>

        </div>

        {/* SUMMARY CARDS */}
        <div className="notifications-summary">

          <div className="notification-summary-card">
            <div className="notification-summary-icon total">
              <Bell size={21} />
            </div>

            <div>
              <span>Total Notifications</span>
              <strong>{notifications.length}</strong>
            </div>
          </div>

          <div className="notification-summary-card">
            <div className="notification-summary-icon unread">
              <Sparkles size={21} />
            </div>

            <div>
              <span>Unread Notifications</span>
              <strong>{unreadCount}</strong>
            </div>
          </div>

        </div>

        {/* TOOLBAR */}
        <div className="notifications-toolbar">

          <div>
            <span>YOUR ACTIVITY</span>
            <h2>Recent Updates</h2>
          </div>

          <button
            type="button"
            className="notifications-read-btn"
            onClick={markAllRead}
            disabled={unreadCount === 0}
          >
            <CheckCheck size={17} />
            Mark all as read
          </button>

        </div>

        {/* EMPTY STATE */}
        {notifications.length === 0 ? (

          <div className="notifications-empty">

            <div className="notifications-empty-icon">
              <ShoppingBag size={36} />
            </div>

            <span>ALL CAUGHT UP</span>

            <h3>No Notifications Yet</h3>

            <p>
              You don't have any notifications right now.
              We'll keep you updated when something new happens.
            </p>

          </div>

        ) : (

          /* NOTIFICATION LIST */
          <div className="notifications-list">

            {notifications.map((item) => (

              <article
                className={`notification-card ${
                  item.unread ? "notification-unread" : ""
                }`}
                key={item.id}
                onClick={() => markAsRead(item.id)}
              >

                {/* ICON */}
                <div className={`notification-icon ${item.type}`}>
                  {getIcon(item.type)}
                </div>

                {/* DETAILS */}
                <div className="notification-details">

                  <div className="notification-title-row">

                    <h3>{item.title}</h3>

                    {item.unread && (
                      <span className="notification-unread-dot"></span>
                    )}

                  </div>

                  <span className={`notification-type ${item.type}`}>
                    {getTypeLabel(item.type)}
                  </span>

                  <p>{item.message}</p>

                  <span className="notification-time">
                    {item.time}
                  </span>

                </div>

                {/* ACTIONS */}
                <div className="notification-actions">

                  {!item.unread && (
                    <span
                      className="notification-read-indicator"
                      title="Read"
                    >
                      <Check size={16} />
                    </span>
                  )}

                  <button
                    type="button"
                    className="notification-delete"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteNotification(item.id);
                    }}
                    aria-label={`Delete ${item.title}`}
                    title="Delete notification"
                  >
                    <Trash2 size={17} />
                  </button>

                </div>

              </article>

            ))}

          </div>

        )}

      </div>
    </main>
  );
};

export default Notifications;
