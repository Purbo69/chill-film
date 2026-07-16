function AuthLayout({ children, backgroundImage }) {
  return (
    <main
      className="flex min-h-screen items-center justify-center bg-black bg-cover bg-center px-4 py-8"
      style={{
        backgroundImage: `
          linear-gradient(
            rgba(0, 0, 0, 0.28),
            rgba(0, 0, 0, 0.5)
          ),
          url("${backgroundImage}")
        `,
      }}
    >
      {children}
    </main>
  );
}

export default AuthLayout;