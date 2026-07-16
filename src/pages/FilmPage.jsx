import BrowsePage from "../components/home/BrowsePage";

import filmHero from "../assets/backgrounds/hero-avatar-the-way-of-water.jpg";
import {
  filmContinueWatching,
  newReleases,
  topRatedMovies,
  trendingMovies,
} from "../data/movies";

const filmSections = [
  {
    title: "Melanjutkan Tonton Film",
    movies: filmContinueWatching,
    variant: "landscape",
  },
  {
    title: "Film Persembahan Chill",
    movies: newReleases,
    variant: "portrait",
  },
  {
    title: "Top Rating Film Hari Ini",
    movies: topRatedMovies,
    variant: "portrait",
  },
  {
    title: "Film Trending",
    movies: trendingMovies,
    variant: "portrait",
  },
  {
    title: "Rilis Baru",
    movies: newReleases,
    variant: "portrait",
  },
];

const filmHeroContent = {
  image: filmHero,
  title: "Avatar: The Way of Water",
  description:
    "Jake Sully tinggal bersama keluarga barunya di Pandora. Ketika ancaman lama kembali, Jake harus bekerja sama dengan Neytiri dan bangsa Na'vi untuk melindungi rumah mereka.",
  ageRating: "13+",
  backgroundPosition: "center 30%",
};

function FilmPage() {
  return (
    <BrowsePage
      hero={filmHeroContent}
      sections={filmSections}
      contentType="film"
    />
  );
}

export default FilmPage;
