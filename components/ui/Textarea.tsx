"use client";

import { forwardRef } from "react";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  wrapperClassName?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, wrapperClassName = "", id, className = "", ...props }, ref) => {
    const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className={`relative ${wrapperClassName}`}>
        <textarea
          ref={ref}
          id={inputId}
          placeholder=" "
          rows={4}
          className={[
            "peer w-full border-b-2 bg-transparent pt-6 pb-2 text-navy resize-none",
            "placeholder-transparent focus:outline-none transition-colors duration-200",
            error
              ? "border-red-400 focus:border-red-500"
              : "border-gray-300 focus:border-gold",
            className,
          ].join(" ")}
          {...props}
        />
        <label
          htmlFor={inputId}
          className={[
            "absolute left-0 top-1 text-xs transition-all duration-200 pointer-events-none",
            "peer-placeholder-shown:top-6 peer-placeholder-shown:text-base",
            "peer-focus:top-1 peer-focus:text-xs",
            error
              ? "text-red-500 peer-focus:text-red-500"
              : "text-gray-500 peer-focus:text-gold",
          ].join(" ")}
        >
          {label}
        </label>
        {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";
