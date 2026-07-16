import Logo from "../branding/Logo";

function AuthHeader({ title, subtitle }) {
  return (
    <header className="text-center">
      <Logo />

      <div className="mt-7">
        <h1 className="text-2xl font-semibold text-white">
          {title}
        </h1>

        <p className="mt-1 text-sm text-[#c1c2c4]">
          {subtitle}
        </p>
      </div>
    </header>
  );
}

export default AuthHeader;