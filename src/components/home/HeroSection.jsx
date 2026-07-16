import heroImage from "../../assets/backgrounds/hero-duty-after-school.jpg";
import GenreDropdown from "./GenreDropdown";
import AppIcon from "../ui/AppIcon";

function HeroSection({
  image = heroImage,
  title = "Duty After School",
  description = "Sebuah benda tak dikenal mengambil alih dunia. Dalam keputusasaan, Departemen Pertahanan mulai merekrut lebih banyak tentara, termasuk siswa sekolah menengah.",
  ageRating = "18+",
  backgroundPosition = "center",
  showGenreSelector = false,
}) {
  return (
    <section
      className="relative flex min-h-[440px] items-end overflow-hidden bg-[#181a1c] pt-14 sm:min-h-[500px] sm:pt-16 md:min-h-[540px]"
    >
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className="hero-background-image absolute inset-x-0 top-0 w-full sm:h-full sm:object-cover"
        style={{ objectPosition: backgroundPosition }}
      />

      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          backgroundImage: `
            linear-gradient(
              to bottom,
              rgba(24, 26, 28, 0) 42%,
              rgba(24, 26, 28, 0.16) 58%,
              rgba(24, 26, 28, 0.48) 74%,
              rgba(24, 26, 28, 0.82) 90%,
              #181a1c 100%
            ),
            linear-gradient(
              to right,
              rgba(12, 14, 15, 0.72) 0%,
              rgba(12, 14, 15, 0.46) 28%,
              rgba(12, 14, 15, 0.12) 52%,
              rgba(12, 14, 15, 0) 68%
            )
          `,
        }}
      />

      {showGenreSelector && <GenreDropdown />}

      <div className="relative z-10 w-full px-5 pb-14 md:px-8 md:pb-20 lg:px-[60px]">
        <div className="max-w-xl text-white">
          <h1 className="text-3xl font-bold sm:text-4xl md:text-5xl">
            {title}
          </h1>

          <p className="mt-3 line-clamp-3 max-w-xl text-xs leading-relaxed text-gray-200 sm:mt-4 sm:text-sm md:text-base">
            {description}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2 sm:mt-6 sm:gap-3">
            <button
              type="button"
              className="rounded-full bg-[#0f1e93] px-5 py-2 text-xs font-semibold hover:bg-[#182bb8] sm:px-6 sm:py-2.5 sm:text-sm"
            >
              Mulai
            </button>

            <button
              type="button"
              className="flex items-center gap-2 rounded-full bg-[#22282a] px-4 py-2 text-xs font-semibold hover:bg-[#303638] sm:px-5 sm:py-2.5 sm:text-sm"
            >
              <AppIcon name="info" className="h-5 w-5" />
              Selengkapnya
            </button>

            <span className="rounded-full border border-gray-400 px-2 py-1 text-xs">
              {ageRating}
            </span>
          </div>
        </div>
      </div>
      <button
        type="button"
        className="absolute bottom-14 right-5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/70 text-white md:bottom-20 md:right-8 lg:right-[60px]"
        aria-label="Matikan atau nyalakan suara"
      >
        <AppIcon name="volumeMuted" className="h-5 w-5" />
      </button>
    </section>
  );
}

export default HeroSection;
