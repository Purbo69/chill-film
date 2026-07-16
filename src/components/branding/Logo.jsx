import logoImage from "../../assets/icons/logo.png";

function Logo() {
  return (
    <div className="flex items-center justify-center gap-2 text-white">
      <img
        src={logoImage}
        alt=""
        aria-hidden="true"
        className="h-8 w-8 object-contain"
      />

      <span className="font-londrina text-4xl leading-none">
        CHILL
      </span>
    </div>
  );
}

export default Logo;