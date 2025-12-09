import React, { ReactNode } from "react";

export interface CardProps {
  children: ReactNode;
  title?: string;
  padding?: number;
  shadow?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  title,
  padding = 20,
  shadow = true,
}) => {
  const styles: React.CSSProperties = {
    backgroundColor: "white",
    borderRadius: "12px",
    padding: `${padding}px`,
    boxShadow: shadow ? "0 2px 8px rgba(0, 0, 0, 0.1)" : "none",
    border: shadow ? "none" : "1px solid #e0e0e0",
  };

  const titleStyles: React.CSSProperties = {
    fontSize: "20px",
    fontWeight: "600",
    marginBottom: "16px",
    color: "#333",
  };

  return (
    <div style={styles}>
      {title && <h3 style={titleStyles}>{title}</h3>}
      {children}
    </div>
  );
};
