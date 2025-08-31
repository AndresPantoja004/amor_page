// src/components/ui/button.tsx
import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ variant = "primary", className = "", children, ...props }) => {
  let base = "px-4 py-2 rounded-lg font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1";
  let colors = "";

  switch (variant) {
    case "primary":
      colors = "bg-rose-500 text-white hover:bg-rose-600 focus:ring-rose-300";
      break;
    case "secondary":
      colors = "bg-rose-100 text-rose-900 hover:bg-rose-200 focus:ring-rose-300";
      break;
    case "outline":
      colors = "border border-rose-300 text-rose-900 hover:bg-rose-50 focus:ring-rose-300";
      break;
  }

  return (
    <button className={`${base} ${colors} ${className}`} {...props}>
      {children}
    </button>
  );
};
