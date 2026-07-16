import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { getMovieDetails } from "../../data/movieDetails";
import { trendingMovies } from "../../data/movies";
import { usePremium } from "../../context/PremiumContext";
import SeriesPlayer from "./SeriesPlayer";
import AppIcon from "../ui/AppIcon";

function EpisodeList({ movie, details, onPlayEpisode }) {
  const episodeRows = Array.from(
    { length: Math.min(details.episodeCount || 5, 5) },
    (_, index) => ({
      number: index + 1,
      title: details.episodeTitles?.[index] || `Episode ${index + 1}`,
    }),
  );

  return (
    <section className="mt-6" aria-labelledby="episode-title">
      <h3 id="episode-title" className="mb-3 text-sm font-semibold sm:text-base">
        Episode
      </h3>

      <div className="space-y-1">
        {episodeRows.map((episode) => (
          <button
            type="button"
            key={episode.number}
            onClick={() => onPlayEpisode(episode.number)}
            className="grid grid-cols-[24px_96px_1fr] items-center gap-3 rounded-md p-2 transition hover:bg-white/5 sm:grid-cols-[28px_130px_1fr]"
          >
            <span className="text-center text-sm text-[#c1c2c4]">
              {episode.number}
            </span>

            <div className="relative aspect-video overflow-hidden rounded">
              <img
                src={movie.image}
                alt=""
                className="h-full w-full object-cover"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-black">
                  <AppIcon name="play" className="h-4 w-4" filled />
                </span>
              </span>
            </div>

            <div className="min-w-0">
              <div className="flex items-center justify-between gap-3">
                <h4 className="truncate text-xs font-semibold sm:text-sm">
                  {episode.title}
                </h4>
                <span className="flex-none text-[10px] text-[#c1c2c4]">
                  {details.duration}
                </span>
              </div>
              <p className="mt-1 line-clamp-2 text-[10px] leading-relaxed text-[#c1c2c4] sm:text-xs">
                Episode {episode.number} dari {details.displayTitle || movie.title}.
              </p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

function RecommendationList({ currentTitle }) {
  const recommendations = trendingMovies
    .filter((movie) => movie.title !== currentTitle)
    .slice(0, 3);

  return (
    <section className="mt-6" aria-labelledby="recommendation-title">
      <h3
        id="recommendation-title"
        className="mb-3 text-sm font-semibold sm:text-base"
      >
        Rekomendasi Serupa
      </h3>

      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        {recommendations.map((movie) => (
          <article key={movie.id} className="overflow-hidden rounded-md bg-[#22282a]">
            <div className="aspect-[2/3] overflow-hidden">
              <img
                src={movie.image}
                alt={`Poster ${movie.title}`}
                className="h-full w-full object-cover transition duration-300 hover:scale-105"
              />
            </div>
            <p className="truncate px-2 py-2 text-[10px] font-medium sm:text-xs">
              {movie.title}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

function MovieDetailModal({ movie, contentType = "film", onClose }) {
  const { isPremium } = usePremium();
  const [playerEpisode, setPlayerEpisode] = useState(null);
  const details = getMovieDetails(movie.title, contentType);
  const isSeries = details.type === "series";
  const displayTitle = details.displayTitle || movie.title;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === "Escape" && playerEpisode === null) {
        onClose();
      }
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [onClose, playerEpisode]);

  return createPortal(
    <div
      className="fixed inset-0 z-[10000] flex items-start justify-center overflow-y-auto bg-black/80 px-3 py-6 backdrop-blur-[2px] sm:px-6 sm:py-10"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <article
        role="dialog"
        aria-modal="true"
        aria-labelledby="movie-detail-title"
        className="my-auto w-full max-w-[760px] overflow-hidden rounded-lg bg-[#181a1c] text-white shadow-2xl ring-1 ring-white/10"
      >
        <header className="relative aspect-video overflow-hidden">
          <img
            src={movie.image}
            alt={`Cuplikan ${movie.title}`}
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#181a1c] via-black/15 to-black/20" />

          <button
            type="button"
            onClick={onClose}
            autoFocus
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#181a1c]/90 text-white transition hover:bg-[#303638]"
            aria-label="Tutup detail"
          >
            <AppIcon name="close" className="h-5 w-5" />
          </button>

          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
            <h2 id="movie-detail-title" className="text-xl font-bold sm:text-3xl">
              {displayTitle}
            </h2>

            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPlayerEpisode(isSeries ? 1 : 0)}
                className="flex items-center gap-2 rounded-full bg-[#0f1e93] px-4 py-2 text-xs font-semibold transition hover:bg-[#182bb8]"
              >
                <AppIcon name="play" className="h-4 w-4" filled />
                Mulai
              </button>

              <button
                type="button"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/70 text-lg transition hover:bg-white/10"
                aria-label="Tambahkan ke Daftar Saya"
              >
                +
              </button>

              <span
                className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                  isPremium
                    ? "bg-amber-300 text-black"
                    : "bg-amber-300/15 text-amber-300 ring-1 ring-amber-300/50"
                }`}
              >
                {isPremium ? "Premium Aktif" : "Premium"}
              </span>
            </div>
          </div>
        </header>

        <div className="p-4 sm:p-6">
          <div className="grid gap-5 text-xs leading-relaxed sm:grid-cols-[1fr_230px] sm:text-sm">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[#c1c2c4]">
                <span className="text-green-400">{details.match}% cocok</span>
                <span>{details.year}</span>
                <span>
                  {isSeries
                    ? `${details.seasons} Season · ${details.episodeCount} Episode`
                    : details.duration}
                </span>
                <span className="rounded border border-[#c1c2c4] px-1.5 py-0.5">
                  {details.ageRating}
                </span>
              </div>

              <p className="mt-3 text-[#e7e7e7]">{details.description}</p>
            </div>

            <dl className="space-y-2 text-[#c1c2c4]">
              <div>
                <dt className="inline">Pemeran: </dt>
                <dd className="inline text-white">{details.cast.join(", ")}</dd>
              </div>
              <div>
                <dt className="inline">Genre: </dt>
                <dd className="inline text-white">{details.genres.join(", ")}</dd>
              </div>
              <div>
                <dt className="inline">Kategori: </dt>
                <dd className="inline text-white">{details.categories.join(", ")}</dd>
              </div>
              <div>
                <dt className="inline">{details.creatorLabel}: </dt>
                <dd className="inline text-white">{details.creator}</dd>
              </div>
            </dl>
          </div>

          {isSeries ? (
            <EpisodeList movie={movie} details={details} onPlayEpisode={setPlayerEpisode} />
          ) : (
            <RecommendationList currentTitle={movie.title} />
          )}
        </div>
      </article>

      {playerEpisode !== null && (
        <SeriesPlayer
          movie={movie}
          details={details}
          initialEpisode={playerEpisode}
          onClose={() => setPlayerEpisode(null)}
        />
      )}
    </div>,
    document.body,
  );
}

export default MovieDetailModal;
