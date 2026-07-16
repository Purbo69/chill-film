import MovieCard from "../components/home/MovieCard";
import Footer from "../components/layout/Footer";
import Navbar from "../components/layout/Navbar";

import { myListMovies } from "../data/movies";

function MyListPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#181a1c]">
      <Navbar />

      <main className="w-full flex-1 px-5 pb-16 pt-24 md:px-8 md:pt-28 lg:px-[60px]">
        <section aria-labelledby="my-list-title">
          <h1
            id="my-list-title"
            className="mb-5 text-xl font-semibold text-white md:mb-7 md:text-2xl"
          >
            Daftar Saya
          </h1>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {myListMovies.map((movie) => (
              <MovieCard
                key={movie.id}
                {...movie}
                variant="portrait"
                layout="grid"
              />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default MyListPage;
