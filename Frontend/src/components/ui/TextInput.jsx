import React from "react";
import { AlertCircle } from "./Icons";

/**
 * Reusable Labeled Input Component.
 * Supports custom labels, placeholders, errors, autofocus, and monospace styles.
 */
export const TextInput = ({
  label,
  placeholder,
  value,
  onChange,
  error = "",
  monospace = false,
  autoFocus = false,
  name,
  defaultValue,
  type = "text",
  className = "",
  id,
  ...props
}) => {
  const inputId = id || `input-${name || Math.random().toString(36).substr(2, 9)}`;

  const fontClass = monospace
    ? "font-mono text-[15px] tracking-wide"
    : "font-sans text-[15px]";

  const borderClass = error
    ? "border-red-500 focus:border-red-500 focus:ring-red-500/12"
    : "border-white/10 hover:border-white/16 focus:border-indigo-500/60 focus:ring-indigo-500/12";

  return (
    <div className={`flex flex-col w-full ${className}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="text-slate-400 text-[13px] font-medium mb-2 select-none"
        >
          {label}
        </label>
      )}
      <input
        type={type}
        id={inputId}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoFocus={autoFocus}
        defaultValue={defaultValue}
        className={`w-full bg-white/4 rounded-lg py-2.5 px-3.5 text-white transition-all duration-150 outline-none border focus:ring-3 ${borderClass} ${fontClass}`}
        {...props}
      />
      {error && (
        <div
          role="alert"
          className="flex items-center gap-1.5 mt-2 text-red-400 text-[13px] leading-none"
        >
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};
