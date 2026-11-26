const VARIANTS = {
  primary:
    "bg-cyan-500 text-zinc-950 hover:bg-cyan-400 focus-visible:outline-cyan-400",
  secondary:
    "bg-zinc-800 text-zinc-100 hover:bg-zinc-700 focus-visible:outline-zinc-500",
  danger:
    "bg-red-600/90 text-white hover:bg-red-500 focus-visible:outline-red-400",
  ghost:
    "bg-transparent text-zinc-300 hover:bg-zinc-800 focus-visible:outline-zinc-500",
};

const SIZES = {
  sm: "px-2.5 py-1.5 text-xs",
  md: "px-4 py-2 text-sm",
  icon: "p-2",
};

/**
 * Reusable button used across the app. Keeping variants/sizes centralized
 * here means every button in the app shares the same look & feel.
 */
export default function Button({
  children,
  variant = "secondary",
  size = "md",
  className = "",
  type = "button",
  ...props
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg font-medium
        transition-colors duration-150 disabled:opacity-40 disabled:cursor-not-allowed
        focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
        ${VARIANTS[variant] ?? VARIANTS.secondary} ${SIZES[size] ?? SIZES.md} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
