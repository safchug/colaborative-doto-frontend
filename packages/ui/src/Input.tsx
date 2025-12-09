import React, { ReactNode } from "react";

export interface InputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: "text" | "email" | "password" | "number";
  disabled?: boolean;
  error?: string;
}

export const Input: React.FC<InputProps> = ({
  value,
  onChange,
  placeholder,
  type = "text",
  disabled = false,
  error,
}) => {
  const styles: React.CSSProperties = {
    width: "100%",
    padding: "10px 12px",
    borderRadius: "6px",
    border: `1px solid ${error ? "#dc3545" : "#ddd"}`,
    fontSize: "16px",
    outline: "none",
    transition: "border-color 0.2s",
  };

  const containerStyles: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  };

  const errorStyles: React.CSSProperties = {
    color: "#dc3545",
    fontSize: "14px",
    marginTop: "4px",
  };

  return (
    <div style={containerStyles}>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        style={styles}
        onFocus={(e) => {
          if (!error) {
            e.currentTarget.style.borderColor = "#646cff";
          }
        }}
        onBlur={(e) => {
          if (!error) {
            e.currentTarget.style.borderColor = "#ddd";
          }
        }}
      />
      {error && <span style={errorStyles}>{error}</span>}
    </div>
  );
};
