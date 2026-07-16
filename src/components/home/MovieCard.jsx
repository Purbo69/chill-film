import { useEffect, useRef, useState } from "react";

import { getMovieDetails } from "../../data/movieDetails";
import MovieHoverPreview from "./MovieHoverPreview";
import MovieDetailModal from "./MovieDetailModal";
import AppIcon from "../ui/AppIcon";

function MovieCard({
  title,
  image,
  rating,
  progress,
  variant = "landscape",
  badge,
  topTen = false,
  duration = "2j 33m",
  episode = "Episode 1",
  ageRating = "13+",
  genres = ["Drama", "Komedi", "Romantis"],
  layout = "row",
  contentType = "film",
}) {
  const cardRef = useRef(null);
  const openTimerRef = useRef(null);
  const closeTimerRef = useRef(null);

  const [previewPosition, setPreviewPosition] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const isLandscape = variant === "landscape";

  function showPreview() {
    const card = cardRef.current;

    if (!card) {
      return;
    }

    const rectangle = card.getBoundingClientRect();

    setPreviewPosition({
      left: rectangle.left + rectangle.width / 2,
      top: rectangle.top,
    });
  }

  function scheduleOpenPreview() {
    clearTimeout(closeTimerRef.current);
    clearTimeout(openTimerRef.current);

    openTimerRef.current = setTimeout(() => {
      showPreview();
    }, 700);
  }

  function scheduleClosePreview() {
    clearTimeout(openTimerRef.current);
    clearTimeout(closeTimerRef.current);

    closeTimerRef.current = setTimeout(() => {
      setPreviewPosition(null);
    }, 150);
  }

  function openDetails() {
    clearTimeout(openTimerRef.current);
    clearTimeout(closeTimerRef.current);
    setPreviewPosition(null);
    setDetailsOpen(true);
  }

  useEffect(() => {
    return () => {
      clearTimeout(openTimerRef.current);
      clearTimeout(closeTimerRef.current);
    };
  }, []);

  const actualDetails = getMovieDetails(title, contentType);

  const previewMovie = {
    title,
    image,
    progress,
    variant,
    duration: actualDetails.duration || duration,
    episode,
    ageRating: actualDetails.ageRating || ageRating,
    genres: actualDetails.genres || genres,
  };

  return (
    <>
      <article
        ref={cardRef}
        tabIndex="0"
        role="button"
        onClick={openDetails}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openDetails();
          }
        }}
        onMouseEnter={scheduleOpenPreview}
        onMouseLeave={scheduleClosePreview}
        onFocus={showPreview}
        onBlur={scheduleClosePreview}
        className={`
          group relative flex-none snap-start
          overflow-hidden bg-[#22282a]
          ${
            layout === "grid"
              ? "w-full rounded-md"
              : isLandscape
              ? `
                w-[260px] rounded-lg
                sm:w-[300px]
                lg:w-[calc((100%-3rem)/4)]
              `
              : `
                w-[150px] rounded-md
                sm:w-[180px]
                lg:w-[calc((100%-4rem)/5)]
              `
          }
        `}
      >
        <div className={isLandscape ? "aspect-video" : "aspect-[2/3]"}>
          <img
            src={image}
            alt={`Poster ${title}`}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        </div>

        {badge && (
          <span className="absolute left-2 top-2 rounded-full bg-[#0f1e93] px-2 py-1 text-[10px] text-white">
            {badge}
          </span>
        )}

        {!isLandscape && topTen && (
          <span className="absolute right-2 top-0 rounded-b bg-red-600 px-1.5 py-1 text-center text-[9px] font-semibold leading-tight text-white">
            Top
            <br />
            10
          </span>
        )}

        {isLandscape && (
          <>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-3 pb-3 pt-10">
              <div className="flex items-center justify-between gap-3">
                <h3 className="truncate text-sm font-semibold text-white">
                  {title}
                </h3>

                <span className="flex flex-none items-center gap-1 text-xs text-white">
                  <AppIcon name="star" className="h-3.5 w-3.5 text-amber-300" filled />
                  {rating}
                </span>
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-0 h-1 bg-white/20">
              <div
                className="h-full bg-red-600"
                style={{
                  width: `${progress}%`,
                }}
              />
            </div>
          </>
        )}
      </article>

      <MovieHoverPreview
        movie={previewMovie}
        position={previewPosition}
        onMouseEnter={() => {
          clearTimeout(openTimerRef.current);
          clearTimeout(closeTimerRef.current);
        }}
        onMouseLeave={scheduleClosePreview}
        onOpenDetails={openDetails}
        contentType={actualDetails.type}
      />

      {detailsOpen && (
        <MovieDetailModal
          movie={previewMovie}
          contentType={actualDetails.type}
          onClose={() => setDetailsOpen(false)}
        />
      )}
    </>
  );
}

export default MovieCard;
