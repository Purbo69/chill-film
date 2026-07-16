import { createPortal } from "react-dom";
import AppIcon from "../ui/AppIcon";

function CircleButton({
  children,
  label,
  filled = false,
  onClick,
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`
        flex h-8 w-8 items-center justify-center
        rounded-full border transition
        ${
          filled
            ? "border-white bg-white text-black hover:bg-gray-200"
            : "border-[#c1c2c4] text-white hover:bg-white/10"
        }
      `}
    >
      {children}
    </button>
  );
}

function MovieHoverPreview({
  movie,
  position,
  onMouseEnter,
  onMouseLeave,
  onOpenDetails,
  contentType = "film",
}) {
  if (!position) {
    return null;
  }

  const previewWidth = Math.min(
    330,
    window.innerWidth - 24,
  );

  const halfWidth = previewWidth / 2;

  const left = Math.min(
    Math.max(position.left, halfWidth + 12),
    window.innerWidth - halfWidth - 12,
  );

  const top = Math.max(position.top - 55, 12);

  return createPortal(
    <article
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="
        fixed z-[9999]
        overflow-hidden rounded-lg
        bg-[#181a1c]
        text-white shadow-2xl
        ring-1 ring-white/10
        animate-[preview-in_160ms_ease-out]
      "
      style={{
        width: `${previewWidth}px`,
        left: `${left}px`,
        top: `${top}px`,
        transform: "translateX(-50%)",
      }}
    >
      <div className="aspect-video overflow-hidden">
        <img
          src={movie.image}
          alt={`Cuplikan ${movie.title}`}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="p-3">
        <div className="flex items-center gap-2">
          <CircleButton
            filled
            label={`Putar ${movie.title}`}
            onClick={onOpenDetails}
          >
            <AppIcon name="play" className="h-4 w-4" filled />
          </CircleButton>

          <CircleButton label="Tambahkan ke daftar saya">
            <AppIcon name="check" className="h-4 w-4" />
          </CircleButton>

          <div className="ml-auto">
            <CircleButton
              label={`Lihat detail ${contentType === "series" ? "series" : "film"}`}
              onClick={onOpenDetails}
            >
              <AppIcon name="chevronDown" className="h-4 w-4" />
            </CircleButton>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-2 text-xs">
          <span className="rounded-full bg-[#3d4142] px-2 py-1 text-[#c1c2c4]">
            {movie.ageRating || "13+"}
          </span>

          <span>{movie.duration || "2j 33m"}</span>
        </div>

        {contentType === "series" && (
          <div className="mt-3">
            <p className="text-xs font-semibold">
              “{movie.episode || "Episode 1"}”
            </p>

            <div className="mt-2 flex items-center gap-2">
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-[#3d4142]">
                <div
                  className="h-full rounded-full bg-[#3254ff]"
                  style={{
                    width: `${movie.progress || 50}%`,
                  }}
                />
              </div>

              <span className="text-[10px] text-[#c1c2c4]">
                {movie.duration || "2j 33m"}
              </span>
            </div>
          </div>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#c1c2c4]">
          {(movie.genres || [
            "Drama",
            "Komedi",
            "Romantis",
          ]).map((genre, index) => (
            <div
              key={genre}
              className="flex items-center gap-2"
            >
              {index > 0 && (
                <span className="h-1 w-1 rounded-full bg-[#c1c2c4]" />
              )}

              <span>{genre}</span>
            </div>
          ))}
        </div>
      </div>
    </article>,
    document.body,
  );
}

export default MovieHoverPreview;
