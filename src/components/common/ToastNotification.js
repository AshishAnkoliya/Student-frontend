import React, { useEffect, useState } from "react";
import "./ToastNotification.css"; // ✅ Custom styles here

const ToastNotification = ({ message, type = "success", onClose, variant = "box" }) => {
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => (prev > 0 ? prev - 2 : 0));
    }, 30);

    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [onClose]);

  const baseClass = `toast-${type}`;

  return (
    <div className={`toast-wrapper toast-${variant} ${baseClass}`}>
      <div className="toast-content">
        {message}
      </div>

      {variant === "bar" && (
        <div
          className="toast-progress"
          style={{ width: `${progress}%` }}
        />
      )}
    </div>
  );
};

export default ToastNotification;
