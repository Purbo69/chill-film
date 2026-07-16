import BrowsePage from "../components/home/BrowsePage";

import seriesHero from "../assets/backgrounds/hero-series-duty-after-school.jpg";

import {
  newReleases,
  seriesContinueWatching,
  topRatedMovies,
  trendingMovies,
} from "../data/movies";

const seriesHeroContent = {
  image: seriesHero,
  title: "Duty After School",
  description:
    "Sebuah benda tak dikenal mengambil alih dunia. Dalam keputusasaan, siswa sekolah menengah direkrut menjadi tentara untuk menghadapi ancaman tersebut.",
  ageRating: "18+",
  backgroundPosition: "center 28%",
};

const seriesSections = [
  {
    title: "Melanjutkan Tonton Series",
    movies: seriesContinueWatching,
    variant: "landscape",
  },
  {
    title: "Series Persembahan Chill",
    movies: newReleases,
    variant: "portrait",
  },
  {
    title: "Top Rating Series Hari Ini",
    movies: topRatedMovies,
    variant: "portrait",
  },
  {
    title: "Series Trending",
    movies: trendingMovies,
    variant: "portrait",
  },
  {
    title: "Rilis Baru",
    movies: newReleases,
    variant: "portrait",
  },
];

function SeriesPage() {
  return (
    <BrowsePage
      hero={seriesHeroContent}
      sections={seriesSections}
      contentType="series"
    />
  );
}

export default SeriesPage;
