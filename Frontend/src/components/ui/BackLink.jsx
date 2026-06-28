import React from "react";
import { Link } from "react-router-dom";

/**
 * Reusable back link.
 * Renders a back-pointing text link that navigates to the specified route.
 */
export const BackLink = ({ to = "/", children = "← Back to home" }) => {
  return (
    <div className="mt-6 text-center">
      <Link
        to={to}
        className="inline-block text-slate-500 hover:text-slate-300 text-[13px] font-medium transition-colors duration-150 outline-none focus-visible:underline"
      >
        {children}
      </Link>
    </div>
  );
};
