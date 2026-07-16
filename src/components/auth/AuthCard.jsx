function AuthCard({ children, className = "" }) {
  return (
    <section
      className={`
        w-full max-w-[430px]
        rounded-2xl
        border border-white/5
        bg-[#181a1c]/95
        px-6 py-8
        shadow-2xl
        backdrop-blur-sm
        sm:px-10 sm:py-10
        ${className}
      `}
    >
      {children}
    </section>
  );
}

export default AuthCard;