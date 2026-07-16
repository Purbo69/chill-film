function Button({
  children,
  type = "button",
  variant = "primary",
  className = "",
  ...props
}) {
  const baseClasses = `
    flex h-11 w-full
    items-center justify-center
    rounded-full px-4
    text-sm font-semibold
    transition
    disabled:cursor-not-allowed
    disabled:opacity-60
  `;

  const variants = {
    primary:
      "bg-[#3d4142] text-white hover:bg-[#505455]",
    secondary:
      "border border-[#3d4142] bg-transparent text-white hover:bg-white/5",
  };

  return (
    <button
      type={type}
      className={`
        ${baseClasses}
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;