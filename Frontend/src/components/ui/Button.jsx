import React from "react";
import { Loader2 } from "./Icons";

/**
 * Reusable Button Component.
 * Supports primary, secondary, ghost, and danger variants, loading state, and icons.
 */
export const Button = ({
  variant = "primary",
  loading = false,
  icon: IconComponent = null,
  fullWidth = false,
  onClick,
  children,
  className = "",
  disabled = false,
  type = "button",
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-150 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/50 cursor-pointer select-none active:scale-98 disabled:pointer-events-none disabled:opacity-50";
  
  const variantStyles = {
    primary: "bg-indigo-600 hover:bg-indigo-500 text-white py-3 px-6 shadow-sm",
    secondary: "bg-transparent border border-white/15 hover:bg-white/6 text-slate-300 py-3 px-6",
    ghost: "bg-transparent hover:bg-white/6 text-slate-400 hover:text-slate-200 py-2 px-4",
    danger: "bg-transparent border border-red-500/30 hover:border-red-500 hover:bg-red-500/8 text-red-400 py-2.5 px-4",
  };

  const widthStyle = fullWidth ? "w-full" : "";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseStyles} ${variantStyles[variant]} ${widthStyle} ${className}`}
      {...props}
    >
      {loading ? (
        <Loader2 className="w-4 h-4 mr-2 text-current" />
      ) : IconComponent ? (
        <span className="mr-2 inline-flex items-center">
          <IconComponent className="w-4 h-4" />
        </span>
      ) : null}
      <span>{children}</span>
    </button>
  );
};
