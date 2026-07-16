import { useRef } from "react";

import MovieCard from "./MovieCard";
import AppIcon from "../ui/AppIcon";

function ArrowButton({ direction, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        absolute top-1/2 z-10
        hidden h-9 w-9 sm:flex -translate-y-1/2
        items-center justify-center
        rounded-full bg-[#22282a]/90
        text-2xl text-white shadow-lg
        transition hover:bg-[#303638]
        ${direction === "left" ? "-left-4" : "-right-4"}
      `}
      aria-label={
        direction === "left" ? "Lihat film sebelumnya" : "Lihat film berikutnya"
      }
    >
      <AppIcon name={direction === "left" ? "chevronLeft" : "chevronRight"} className="h-5 w-5" />
    </button>
  );
}

function MovieRow({
  id,
  title,
  movies,
  variant = "portrait",
  contentType = "film",
}) {
  const movieListRef = useRef(null);

  function scrollMovies(direction) {
    const movieList = movieListRef.current;

    if (!movieList) {
      return;
    }

    const distance = movieList.clientWidth * 0.8;

    movieList.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  }

  return (
    <section id={id} className="py-4 sm:py-5 md:py-6">
      <h2 className="mb-3 text-base font-semibold text-white sm:mb-4 sm:text-lg md:text-xl">
        {title}
      </h2>

      <div className="relative">
        <ArrowButton direction="left" onClick={() => scrollMovies("left")} />

        <div
          ref={movieListRef}
          className="
            flex snap-x snap-mandatory gap-4
            overflow-x-auto py-3 scroll-smooth
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
          "
        >
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              {...movie}
              variant={variant}
              contentType={contentType}
            />
          ))}
        </div>

        <ArrowButton direction="right" onClick={() => scrollMovies("right")} />
      </div>
    </section>
  );
}

export default MovieRow;
