import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline";
  size?: "sm" | "md" | "lg";
}

const sizeClasses = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-3.5 text-base",
};

const variantClasses = {
  primary:
    "bg-mocha-900 text-white hover:bg-mocha-800 border border-transparent",
  outline:
    "bg-transparent text-mocha-900 border border-mocha-900 hover:bg-mocha-900 hover:text-white",
};

export default function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`
        inline-flex items-center justify-center gap-2 rounded-full
        font-sans font-semibold tracking-wide
        transition-colors duration-[250ms] ease-out
        focus-visible:outline-none focus-visible:ring-2
        focus-visible:ring-bronze-500 focus-visible:ring-offset-2
        focus-visible:ring-offset-latte-200
        disabled:opacity-50 disabled:pointer-events-none
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}
