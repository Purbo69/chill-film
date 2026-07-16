import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useNavigate } from "react-router";

import avatarImage from "../assets/icons/avatar.png";
import MovieCard from "../components/home/MovieCard";
import Footer from "../components/layout/Footer";
import Navbar from "../components/layout/Navbar";
import AppIcon from "../components/ui/AppIcon";
import { usePremium } from "../context/PremiumContext";
import { myListMovies } from "../data/movies";

const PROFILE_KEY = "chill-profile";
const AVATAR_KEY = "chill-profile-avatar";
const DEFAULT_PROFILE = {
  name: "Williem",
  email: "williem1990@gmail.com",
  password: "password123",
};

function loadStoredProfile() {
  try {
    const savedProfile = localStorage.getItem(PROFILE_KEY);
    return savedProfile ? { ...DEFAULT_PROFILE, ...JSON.parse(savedProfile) } : DEFAULT_PROFILE;
  } catch {
    return DEFAULT_PROFILE;
  }
}

function ProfileField({ label, name, value, type = "text", onChange }) {
  return (
    <label className="block rounded-md border border-white/10 bg-[#22282a] px-3 py-2 transition focus-within:border-white/30">
      <span className="block text-[10px] text-[#c1c2c4]">{label}</span>
      <span className="flex items-center gap-3">
        <input
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          className="min-w-0 flex-1 bg-transparent text-xs text-white outline-none sm:text-sm"
        />
        <span className="text-white/80"><AppIcon name="pencil" className="h-4 w-4" /></span>
      </span>
    </label>
  );
}

function SubscriptionCard({ isPremium, onUpgrade, onCancel }) {
  if (isPremium) {
    return (
      <aside className="relative overflow-hidden rounded-lg bg-gradient-to-br from-[#536deb] to-[#243bd0] p-5 text-white shadow-xl sm:p-6">
        <span className="inline-flex rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold text-[#2037c7]">Aktif</span>
        <h2 className="mt-3 text-xl font-bold sm:text-2xl">Akun Premium Individual+</h2>
        <p className="mt-2 max-w-lg text-xs leading-relaxed text-white/85 sm:text-sm">
          Saat ini kamu sedang menggunakan akses akun premium.
        </p>
        <p className="mt-4 text-[10px] text-white/70 sm:text-xs">Berakhir hingga 17 Desember 2026</p>
        <button
          type="button"
          onClick={onCancel}
          className="relative z-10 mt-5 rounded-full border border-white/70 px-4 py-2 text-xs font-semibold transition hover:bg-white/10"
        >
          Berhenti Berlangganan
        </button>
        <span className="pointer-events-none absolute -bottom-14 -right-10 h-36 w-36 rounded-full bg-white/10" />
      </aside>
    );
  }

  return (
    <aside className="flex items-start gap-4 rounded-lg bg-[#3d4142] p-5 text-white shadow-xl sm:p-6">
      <AppIcon name="party" className="h-8 w-8 flex-none text-amber-300" />
      <div className="min-w-0 flex-1">
        <h2 className="text-sm font-semibold sm:text-base">Saat ini anda belum berlangganan</h2>
        <p className="mt-2 text-[10px] leading-relaxed text-[#d7d7d7] sm:text-xs">
          Dapatkan akses tak terbatas ke ribuan film dan series kesukaan kamu!
        </p>
        <div className="mt-4 text-right">
          <button type="button" onClick={onUpgrade} className="rounded bg-white px-4 py-2 text-[10px] font-semibold text-[#181a1c] transition hover:bg-gray-200 sm:text-xs">
            Mulai Berlangganan
          </button>
        </div>
      </div>
    </aside>
  );
}

function CancelSubscriptionModal({ isOpen, onClose, onConfirm }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <article
        role="dialog"
        aria-modal="true"
        aria-labelledby="cancel-premium-title"
        className="w-full max-w-md rounded-xl bg-[#22282a] p-6 text-center text-white shadow-2xl ring-1 ring-white/10 sm:p-8"
      >
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-500/15 text-red-400">
          <AppIcon name="close" className="h-6 w-6" />
        </span>
        <h2 id="cancel-premium-title" className="mt-4 text-xl font-semibold">
          Berhenti Berlangganan?
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#c1c2c4]">
          Akses film dan series premium akan langsung dinonaktifkan dan akunmu kembali menggunakan paket gratis.
        </p>
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-center">
          <button type="button" onClick={onClose} className="rounded-full border border-white/50 px-5 py-2.5 text-sm font-semibold transition hover:bg-white/10">
            Tetap Berlangganan
          </button>
          <button type="button" onClick={onConfirm} className="rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold transition hover:bg-red-500">
            Ya, Berhenti
          </button>
        </div>
      </article>
    </div>,
    document.body,
  );
}

function ProfilePage() {
  const navigate = useNavigate();
  const { isPremium, deactivatePremium } = usePremium();
  const fileInputRef = useRef(null);
  const savedTimerRef = useRef(null);
  const [saved, setSaved] = useState(false);
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [avatar, setAvatar] = useState(() => localStorage.getItem(AVATAR_KEY) || avatarImage);
  const [profile, setProfile] = useState(loadStoredProfile);

  useEffect(() => () => window.clearTimeout(savedTimerRef.current), []);

  function updateProfile(event) {
    const { name, value } = event.target;
    setProfile((current) => ({ ...current, [name]: value }));
    setSaved(false);
  }

  function saveProfile() {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    setSaved(true);
    window.clearTimeout(savedTimerRef.current);
    savedTimerRef.current = window.setTimeout(() => setSaved(false), 2200);
  }

  function changeAvatar(event) {
    const file = event.target.files?.[0];
    if (!file || file.size > 1024 * 1024) return;
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      const image = String(reader.result);
      setAvatar(image);
      localStorage.setItem(AVATAR_KEY, image);
      window.dispatchEvent(new CustomEvent("chill-avatar-change", { detail: image }));
    });
    reader.readAsDataURL(file);
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#181a1c] text-white">
      <Navbar />

      <main className="w-full flex-1 px-5 pb-16 pt-24 md:px-8 md:pt-28 lg:px-[60px]">
        <h1 className="text-xl font-semibold md:text-2xl">Profil Saya</h1>

        <section className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(360px,480px)_minmax(380px,1fr)] lg:gap-14 xl:gap-20">
          <div>
            <div className="flex items-center gap-4">
              <img src={avatar} alt="Foto profil" className="h-20 w-20 rounded-full object-cover ring-2 ring-white/15 sm:h-24 sm:w-24" />
              <div>
                <button type="button" onClick={() => fileInputRef.current?.click()} className="rounded-full border border-[#3254ff] px-4 py-2 text-xs font-semibold text-[#6d88ff] transition hover:bg-[#3254ff]/10">Ubah Foto</button>
                <p className="mt-2 text-[10px] text-[#c1c2c4]">Maksimal 1 MB</p>
                <input ref={fileInputRef} type="file" accept="image/*" onChange={changeAvatar} className="hidden" />
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <ProfileField label="Nama Pengguna" name="name" value={profile.name} onChange={updateProfile} />
              <ProfileField label="Email" name="email" value={profile.email} type="email" onChange={updateProfile} />
              <ProfileField label="Kata Sandi" name="password" value={profile.password} type="password" onChange={updateProfile} />
            </div>

            <div className="mt-5 flex items-center gap-3">
              <button type="button" onClick={saveProfile} className="rounded-full bg-[#0f1e93] px-5 py-2.5 text-xs font-semibold transition hover:bg-[#182bb8]">Simpan</button>
              {saved && <span className="text-xs text-green-400">Profil berhasil disimpan</span>}
            </div>
          </div>

          <SubscriptionCard
            isPremium={isPremium}
            onUpgrade={() => navigate("/premium")}
            onCancel={() => setCancelModalOpen(true)}
          />
        </section>

        <section className="mt-14" aria-labelledby="profile-list-title">
          <div className="mb-5 flex items-center justify-between">
            <h2 id="profile-list-title" className="text-lg font-semibold md:text-xl">Daftar Saya</h2>
            <Link to="/daftar-saya" className="text-xs text-[#c1c2c4] transition hover:text-white">Lihat Semua</Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6">
            {myListMovies.slice(0, 6).map((movie) => (
              <MovieCard key={movie.id} {...movie} variant="portrait" layout="grid" />
            ))}
          </div>
        </section>
      </main>

      <Footer />
      <CancelSubscriptionModal
        isOpen={cancelModalOpen}
        onClose={() => setCancelModalOpen(false)}
        onConfirm={() => {
          deactivatePremium();
          setCancelModalOpen(false);
        }}
      />
    </div>
  );
}

export default ProfilePage;
