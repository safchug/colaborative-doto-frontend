import React, { ReactNode } from "react";

export interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: "primary" | "secondary" | "danger";
  type?: "button" | "submit" | "reset";
}

export const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  disabled = false,
  variant = "primary",
  type = "button",
}) => {
  // For web, render a button element
  if (typeof window !== "undefined" && "document" in window) {
    const styles: React.CSSProperties = {
      padding: "10px 20px",
      borderRadius: "8px",
      border: "none",
      cursor: disabled ? "not-allowed" : "pointer",
      fontSize: "16px",
      fontWeight: "500",
      opacity: disabled ? 0.6 : 1,
      backgroundColor:
        variant === "primary"
          ? "#646cff"
          : variant === "danger"
          ? "#dc3545"
          : "#6c757d",
      color: "white",
      transition: "all 0.2s",
    };

    return (
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        style={styles}
        onMouseEnter={(e) => {
          if (!disabled) {
            e.currentTarget.style.opacity = "0.9";
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.opacity = disabled ? "0.6" : "1";
        }}
      >
        {children}
      </button>
    );
  }

  // For React Native, return a basic text component
  // The actual React Native implementation would be imported dynamically
  return React.createElement("text", { onClick }, children);
};
