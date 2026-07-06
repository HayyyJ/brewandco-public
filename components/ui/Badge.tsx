interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

const badgeColorMap: Record<string, string> = {
  Popular: "text-bronze-600 border-bronze-400/60 bg-bronze-100/60",
  "House Favorite": "text-mocha-700 border-mocha-400/40 bg-latte-300/80",
  Seasonal: "text-bronze-700 border-bronze-500/50 bg-bronze-100/40",
  New: "text-mocha-800 border-mocha-600/40 bg-latte-icon/80",
  Vegetarian: "text-mocha-700 border-mocha-500/40 bg-latte-300/60",
};

export default function Badge({ children, className = "" }: BadgeProps) {
  const colorClass =
    badgeColorMap[children as string] ??
    "text-bronze-500 border-bronze-500/50 bg-bronze-100/50";

  return (
    <span
      className={`
        inline-flex items-center px-2.5 py-0.5 rounded-full
        font-sans text-xs font-medium tracking-wide
        border
        ${colorClass}
        ${className}
      `}
    >
      {children}
    </span>
  );
}
