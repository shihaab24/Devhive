import React from "react";

/**
 * AuthCard layout wrapper.
 * Renders page titles and subtitles above a card container that encloses form children.
 */
export const AuthCard = ({ title, subtitle, children, className = "" }) => {
  return (
    <div className={`w-full max-w-[440px] px-4 ${className}`}>
      {/* Header section above the card */}
      <div className="mb-8 text-left">
        <h1 className="text-white text-3xl font-semibold tracking-tight mb-2">
          {title}
        </h1>
        {subtitle && (
          <p className="text-slate-400 text-[15px] font-normal leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      {/* Flat card container */}
      <div className="bg-white/[0.03] border border-white/[0.08] rounded-xl p-8 w-full">
        {children}
      </div>
    </div>
  );
};
