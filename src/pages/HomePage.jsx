import HeroSection from "../components/home/HeroSection";
import MovieRow from "../components/home/MovieRow";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import {
  continueWatching,
  newReleases,
  topRatedMovies,
  trendingMovies,
} from "../data/movies";

function HomePage() {
  return (
  <div className="min-h-screen bg-[#181a1c]">
    <Navbar />

    <HeroSection />

    <main className="w-full px-5 pb-16 md:px-8 lg:px-[60px]">
      <MovieRow
        id="film"
        title="Melanjutkan Tonton Film"
        movies={continueWatching}
        variant="landscape"
      />

      <MovieRow
        id="series"
        title="Top Rating Film dan Series Hari Ini"
        movies={topRatedMovies}
        variant="portrait"
      />

      <MovieRow
        title="Film Trending"
        movies={trendingMovies}
        variant="portrait"
      />

      <MovieRow
        title="Rilis Baru"
        movies={newReleases}
        variant="portrait"
      />
    </main>

    <Footer />
  </div>
);
}

export default HomePage;
