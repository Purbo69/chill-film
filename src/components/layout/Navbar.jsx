import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";

import logoImage from "../../assets/icons/logo.png";
import avatarImage from "../../assets/icons/avatar.png";
import { usePremium } from "../../context/PremiumContext";
import AppIcon from "../ui/AppIcon";

function Navbar() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const { isPremium } = usePremium();
  const [profileAvatar, setProfileAvatar] = useState(
    () => localStorage.getItem("chill-profile-avatar") || avatarImage,
  );

  useEffect(() => {
    const updateAvatar = (event) => setProfileAvatar(event.detail || avatarImage);
    window.addEventListener("chill-avatar-change", updateAvatar);
    return () => window.removeEventListener("chill-avatar-change", updateAvatar);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[#181a1c]">
      <nav className="flex h-14 w-full items-center justify-between px-4 sm:h-16 sm:px-6 md:px-8 lg:px-[60px]">
        <div className="flex min-w-0 items-center gap-4 sm:gap-6 md:gap-10">
          <Link to="/" className="flex items-center gap-2 text-white">
            <img src={logoImage} alt="" className="h-6 w-6 object-contain" />

            <span className="font-londrina hidden text-2xl text-white sm:block">
              CHILL
            </span>
          </Link>

          <div className="flex items-center gap-3 text-[11px] text-white sm:gap-5 sm:text-xs md:gap-7 md:text-sm">
            <NavLink
              to="/series"
              className={({ isActive }) =>
                `transition hover:text-gray-300 ${
                  isActive ? "font-semibold text-white" : ""
                }`
              }
            >
              Series
            </NavLink>

            <NavLink
              to="/film"
              className={({ isActive }) =>
                `transition hover:text-gray-300 ${
                  isActive ? "font-semibold text-white" : ""
                }`
              }
            >
              Film
            </NavLink>

            <NavLink
              to="/daftar-saya"
              className={({ isActive }) =>
                `transition hover:text-gray-300 ${
                  isActive ? "font-semibold text-white" : ""
                }`
              }
            >
              Daftar Saya
            </NavLink>
          </div>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            className="flex items-center gap-2"
            aria-label="Buka menu profil"
            aria-expanded={menuOpen}
          >
            <img
              src={profileAvatar}
              alt="Foto profil"
              className="h-8 w-8 rounded-full object-cover"
            />

            <AppIcon name="chevronDown" className={`h-4 w-4 text-white transition ${menuOpen ? "rotate-180" : ""}`} />
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-12 w-40 rounded-lg bg-[#181a1c] p-2 text-sm text-white shadow-xl ring-1 ring-white/10">
              <Link
                to="/profil"
                onClick={() => setMenuOpen(false)}
                className="block w-full rounded px-3 py-2 text-left hover:bg-white/10"
              >
                Profil Saya
              </Link>

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  navigate("/premium");
                }}
                className="flex w-full items-center justify-between rounded px-3 py-2 text-left hover:bg-white/10"
              >
                {isPremium ? "Premium Aktif" : "Ubah Premium"}
                {isPremium && (
                  <span className="h-2 w-2 rounded-full bg-amber-300" aria-label="Premium aktif" />
                )}
              </button>

              <Link
                to="/login"
                className="block rounded px-3 py-2 hover:bg-white/10"
              >
                Keluar
              </Link>
            </div>
          )}
        </div>
      </nav>

    </header>
  );
}

export default Navbar;
