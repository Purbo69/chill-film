import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router";

import tedLassoVideo from "../../assets/video/Ted lasso.mp4";
import { usePremium } from "../../context/PremiumContext";
import AppIcon from "../ui/AppIcon";

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];
const SUBTITLES = ["Mati", "Indonesia", "English"];

function MenuButton({ label, active = false, children, onClick }) {
  return <button type="button" aria-label={label} aria-pressed={active} onClick={onClick} className={`flex h-9 min-w-9 items-center justify-center rounded-full px-2 transition ${active ? "bg-white text-black" : "text-white hover:bg-white/15"}`}>{children}</button>;
}

const PREMIUM_BENEFITS = [
  { icon: "download", label: <>Download Konten<br />Pilihan</> },
  { icon: "adsOff", label: "Tidak Ada Iklan" },
  { icon: "filmReel", label: "Tonton Semua Konten" },
  { icon: "badge4k", label: <>Kualitas Maksimal<br />Sampai Dengan 4K</> },
  { icon: "devices", label: <>Tonton di TV, Tablet,<br />Mobile, dan Laptop</> },
  { icon: "subtitles", label: <>Subtitle Untuk Konten<br />Pilihan</> },
];

function PremiumGate() {
  const navigate = useNavigate();

  return (
    <div className="absolute inset-0 z-40 flex items-center justify-center overflow-y-auto bg-black/75 px-5 py-8 text-center backdrop-blur-[1px]">
      <div className="w-full max-w-[650px]">
        <h2 className="flex items-center justify-center gap-2 text-2xl font-bold sm:text-[32px]">Layanan Premium<AppIcon name="sparkle" className="h-7 w-7 text-amber-300" /></h2>
        <p className="mt-1 text-sm text-white/90 sm:text-base">Tingkatkan paket anda untuk dapat menonton video ini.</p>

        <p className="mt-12 text-sm font-medium sm:text-base">Kenapa Harus Berlangganan?</p>
        <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-3 sm:gap-x-12">
          {PREMIUM_BENEFITS.map((item) => (
            <div key={item.icon} className="flex min-h-[72px] flex-col items-center justify-start">
              <AppIcon name={item.icon} className="h-7 w-7 text-white" />
              <p className="mt-3 text-[11px] leading-relaxed text-white/85 sm:text-sm">{item.label}</p>
            </div>
          ))}
        </div>

        <button type="button" onClick={() => navigate("/premium")} className="mt-8 rounded-full bg-[#0f1e93] px-7 py-3 text-sm font-semibold transition hover:bg-[#182bb8]">Ubah Jadi Premium</button>
      </div>
    </div>
  );
}

function SeriesPlayer({ movie, details, initialEpisode = 1, onClose }) {
  const playerRef = useRef(null);
  const videoRef = useRef(null);
  const hideTimerRef = useRef(null);
  const { isPremium } = usePremium();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [subtitle, setSubtitle] = useState("Mati");
  const [menu, setMenu] = useState(null);
  const [episode, setEpisode] = useState(initialEpisode);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [premiumOpen, setPremiumOpen] = useState(!isPremium);
  const [videoError, setVideoError] = useState(false);

  const episodes = useMemo(() => Array.from({ length: Math.min(details.episodeCount || 5, 10) }, (_, index) => ({
    number: index + 1,
    title: details.episodeTitles?.[index] || `Episode ${index + 1}`,
  })), [details.episodeCount, details.episodeTitles]);
  const currentEpisode = episodes.find((item) => item.number === episode) || episodes[0];
  const nextEpisode = episodes.find((item) => item.number === episode + 1);
  const isSeries = details.type === "series";
  const playerTitle = isSeries
    ? `${details.displayTitle || movie.title} Episode ${episode}: ${currentEpisode?.title}`
    : details.displayTitle || movie.title;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    const updateTime = () => setCurrentTime(video.currentTime);
    const updateDuration = () => setDuration(video.duration || 0);
    const started = () => setIsPlaying(true);
    const paused = () => setIsPlaying(false);
    const ended = () => {
      setIsPlaying(false);
      setMenu(isSeries ? (nextEpisode ? "next" : "episodes") : null);
    };
    video.addEventListener("timeupdate", updateTime);
    video.addEventListener("loadedmetadata", updateDuration);
    video.addEventListener("durationchange", updateDuration);
    video.addEventListener("play", started);
    video.addEventListener("pause", paused);
    video.addEventListener("ended", ended);
    return () => {
      video.removeEventListener("timeupdate", updateTime);
      video.removeEventListener("loadedmetadata", updateDuration);
      video.removeEventListener("durationchange", updateDuration);
      video.removeEventListener("play", started);
      video.removeEventListener("pause", paused);
      video.removeEventListener("ended", ended);
    };
  }, [isSeries, nextEpisode]);

  useEffect(() => {
    const closeWithEscape = (event) => {
      if (event.key !== "Escape") return;
      if (menu) setMenu(null);
      else onClose();
    };
    document.addEventListener("keydown", closeWithEscape);
    return () => {
      clearTimeout(hideTimerRef.current);
      document.removeEventListener("keydown", closeWithEscape);
    };
  }, [menu, onClose]);

  function showControls() {
    setControlsVisible(true);
    clearTimeout(hideTimerRef.current);
    if (isPlaying && !menu && !premiumOpen) hideTimerRef.current = setTimeout(() => setControlsVisible(false), 2800);
  }

  async function togglePlay() {
    const video = videoRef.current;
    if (!video || videoError) return;
    if (video.paused) {
      await video.play().catch(() => setVideoError(true));
    } else {
      video.pause();
    }
  }

  function chooseEpisode(number) {
    if (!isPremium && number > 1) {
      setMenu(null);
      setPremiumOpen(true);
      return;
    }
    const video = videoRef.current;
    setEpisode(number);
    setMenu(null);
    setCurrentTime(0);
    setVideoError(false);
    if (video) { video.currentTime = 0; video.play().catch(() => {}); }
  }

  async function toggleFullscreen() {
    const player = playerRef.current;
    const video = videoRef.current;

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
        window.screen.orientation?.unlock?.();
        return;
      }

      if (player?.requestFullscreen) {
        await player.requestFullscreen();
        await window.screen.orientation?.lock?.("landscape").catch(() => {});
      } else if (video?.webkitEnterFullscreen) {
        video.webkitEnterFullscreen();
      } else if (video?.requestFullscreen) {
        await video.requestFullscreen();
      }
    } catch {
      // Fullscreen dapat ditolak oleh browser atau pengaturan perangkat.
    }
  }

  const toggleMenu = (name) => setMenu((current) => current === name ? null : name);
  const jump = (seconds) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = Math.min(Math.max(video.currentTime + seconds, 0), duration || video.currentTime + seconds);
  };
  const skipIntro = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = Math.min(90, Math.max((duration || 91) - 1, 0));
  };

  return createPortal(
    <div ref={playerRef} className={`fixed inset-0 z-[20000] h-[100dvh] w-screen overflow-hidden bg-black text-white ${controlsVisible ? "cursor-default" : "cursor-none"}`} onMouseMove={showControls} onTouchStart={showControls}>
      <video ref={videoRef} src={tedLassoVideo} className="h-full w-full object-contain" playsInline preload="metadata" onClick={togglePlay} onError={() => setVideoError(true)} />
      {videoError && <div className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm text-white/70">Video tidak dapat dimuat. Pastikan file <strong className="mx-1 text-white">Ted lasso.mp4</strong> tidak rusak.</div>}
      {subtitle !== "Mati" && currentTime > 1 && <div className="pointer-events-none absolute inset-x-4 bottom-24 z-10 text-center text-sm font-semibold drop-shadow-[0_2px_2px_#000] sm:bottom-28 sm:text-lg"><span className="rounded bg-black/65 px-2 py-1">{subtitle === "Indonesia" ? "Terima kasih sudah hadir hari ini." : "Thank you for being here today."}</span></div>}
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent transition-opacity ${controlsVisible ? "opacity-100" : "opacity-0"}`} />

      {!premiumOpen && !videoError && controlsVisible && <button type="button" onClick={togglePlay} className="absolute left-1/2 top-1/2 z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-white/80 bg-black/25 transition hover:scale-105" aria-label={isPlaying ? "Jeda video" : "Putar video"}><AppIcon name={isPlaying ? "pause" : "play"} className={`${isPlaying ? "" : "ml-1"} h-7 w-7`} /></button>}

      <div className={`absolute inset-x-0 bottom-0 z-30 h-[58px] bg-black/55 px-3 transition-opacity sm:h-[64px] sm:px-5 ${controlsVisible ? "opacity-100" : "pointer-events-none opacity-0"}`}>
        <button type="button" onClick={skipIntro} className="absolute bottom-[70px] right-5 rounded-full bg-white px-4 py-1.5 text-[10px] font-semibold text-[#181a1c] shadow sm:right-8 sm:text-xs">Lewati Intro</button>
        <div className="relative flex h-full items-center">
          <div className="flex items-center gap-0.5 sm:gap-1">
            <MenuButton label={isPlaying ? "Jeda" : "Putar"} onClick={togglePlay}><AppIcon name={isPlaying ? "pause" : "play"} /></MenuButton>
            <MenuButton label="Mundur 10 detik" onClick={() => jump(-10)}><span className="relative"><AppIcon name="rewind" /><b className="absolute inset-0 flex items-center justify-center pt-0.5 text-[8px]">10</b></span></MenuButton>
            <MenuButton label="Maju 10 detik" onClick={() => jump(10)}><span className="relative"><AppIcon name="forward" /><b className="absolute inset-0 flex items-center justify-center pt-0.5 text-[8px]">10</b></span></MenuButton>
            <MenuButton label={muted ? "Nyalakan suara" : "Bisukan"} onClick={() => { const next = !muted; setMuted(next); videoRef.current.muted = next; }}><AppIcon name={muted ? "muted" : "volume"} /></MenuButton>
          </div>

          <p className="pointer-events-none absolute left-1/2 max-w-[34%] -translate-x-1/2 truncate rounded bg-black/20 px-4 py-3 text-center text-[10px] font-medium sm:max-w-[42%] sm:text-xs">{playerTitle}</p>

          <div className="ml-auto flex items-center gap-0.5 sm:gap-1">
            {isSeries && <MenuButton label="Episode selanjutnya" active={menu === "next"} onClick={() => toggleMenu("next")}><AppIcon name="next" /></MenuButton>}
            {isSeries && <MenuButton label="Daftar episode" active={menu === "episodes"} onClick={() => toggleMenu("episodes")}><AppIcon name="episodes" /></MenuButton>}
            <MenuButton label="Terjemahan" active={menu === "subtitles"} onClick={() => toggleMenu("subtitles")}><AppIcon name="subtitles" /></MenuButton>
            <MenuButton label="Kecepatan" active={menu === "speed"} onClick={() => toggleMenu("speed")}><AppIcon name="speed" /></MenuButton>
            <MenuButton label="Layar penuh" onClick={toggleFullscreen}><AppIcon name="fullscreen" /></MenuButton>
          </div>
        </div>
      </div>

      {menu === "subtitles" && <div className="absolute bottom-20 right-4 z-30 w-52 rounded-xl bg-[#22282a]/95 p-3 shadow-2xl ring-1 ring-white/10 sm:bottom-24 sm:right-16"><p className="mb-2 text-xs font-semibold text-white/60">Terjemahan</p>{SUBTITLES.map((item) => <button key={item} type="button" onClick={() => { setSubtitle(item); setMenu(null); }} className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm hover:bg-white/10 ${subtitle === item ? "text-[#6d88ff]" : ""}`}>{item}{subtitle === item && <AppIcon name="check" className="h-4 w-4" />}</button>)}</div>}
      {menu === "speed" && <div className="absolute bottom-20 right-4 z-30 w-48 rounded-xl bg-[#22282a]/95 p-3 shadow-2xl ring-1 ring-white/10 sm:bottom-24 sm:right-16"><p className="mb-2 text-xs font-semibold text-white/60">Kecepatan</p>{SPEEDS.map((item) => <button key={item} type="button" onClick={() => { setSpeed(item); videoRef.current.playbackRate = item; setMenu(null); }} className={`flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-left text-sm hover:bg-white/10 ${speed === item ? "text-[#6d88ff]" : ""}`}>{item === 1 ? "Normal" : `${item}x`}{speed === item && <AppIcon name="check" className="h-4 w-4" />}</button>)}</div>}
      {menu === "next" && <div className="absolute bottom-20 right-4 z-30 w-[min(330px,calc(100%-2rem))] rounded-xl bg-[#22282a]/95 p-3 shadow-2xl ring-1 ring-white/10 sm:bottom-24 sm:right-16"><p className="mb-2 text-xs text-white/60">Episode selanjutnya</p>{nextEpisode ? <button type="button" onClick={() => chooseEpisode(nextEpisode.number)} className="flex w-full gap-3 rounded-lg p-2 text-left hover:bg-white/10"><img src={movie.image} alt="" className="h-16 w-28 rounded object-cover" /><span className="min-w-0"><strong className="block truncate text-sm">E{nextEpisode.number} · {nextEpisode.title}</strong><span className="mt-1 block text-xs text-white/60">Putar episode berikutnya</span></span></button> : <p className="p-2 text-sm">Kamu sudah berada di episode terakhir.</p>}</div>}
      {menu === "episodes" && <div className="absolute bottom-20 right-4 z-30 max-h-[55vh] w-[min(390px,calc(100%-2rem))] overflow-y-auto rounded-xl bg-[#22282a]/95 p-3 shadow-2xl ring-1 ring-white/10 sm:bottom-24 sm:right-16"><div className="mb-2 flex items-center justify-between"><p className="text-sm font-semibold">Daftar Episode</p><span className="text-xs text-white/50">Season 1</span></div>{episodes.map((item) => <button key={item.number} type="button" onClick={() => chooseEpisode(item.number)} className={`flex w-full items-center gap-3 rounded-lg p-2 text-left hover:bg-white/10 ${episode === item.number ? "bg-white/10" : ""}`}><span className="w-5 text-center text-xs text-white/60">{item.number}</span><img src={movie.image} alt="" className="h-12 w-20 rounded object-cover" /><span className="min-w-0 flex-1"><strong className="block truncate text-xs sm:text-sm">{item.title}</strong><span className="text-[10px] text-white/50">{details.duration}</span></span>{episode === item.number && <span className="text-[#6d88ff]"><AppIcon name="play" className="h-4 w-4" /></span>}</button>)}</div>}
      {premiumOpen && <PremiumGate />}
    </div>,
    document.body,
  );
}

export default SeriesPlayer;
