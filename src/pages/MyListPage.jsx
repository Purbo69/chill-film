import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  DeleteMovieModal,
  MovieFormModal,
  MyListItem,
} from "../components/home/MyListEditor";
import Footer from "../components/layout/Footer";
import Navbar from "../components/layout/Navbar";
import AppIcon from "../components/ui/AppIcon";

import { myListMovies } from "../data/movies";
import {
  createMovie,
  editMovie,
  fetchMovies,
  removeMovie,
  selectMovies,
  selectMoviesError,
  selectMoviesStatus,
} from "../store/redux/moviesSlice";

function MyListPage() {
  const dispatch = useDispatch();
  const movies = useSelector(selectMovies);
  const status = useSelector(selectMoviesStatus);
  const error = useSelector(selectMoviesError);
  const [editorMovie, setEditorMovie] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [movieToDelete, setMovieToDelete] = useState(null);

  useEffect(() => {
    if (status === "idle") dispatch(fetchMovies());
  }, [dispatch, status]);

  function openCreateForm() {
    setEditorMovie(null);
    setFormOpen(true);
  }

  function openEditForm(movie) {
    setEditorMovie(movie);
    setFormOpen(true);
  }

  async function saveMovie(movieData) {
    if (editorMovie) {
      await dispatch(
        editMovie({ id: editorMovie.id, movieData }),
      ).unwrap();
    } else {
      await dispatch(createMovie(movieData)).unwrap();
    }

    setFormOpen(false);
    setEditorMovie(null);
  }

  async function deleteMovie() {
    try {
      await dispatch(removeMovie(movieToDelete.id)).unwrap();
      setMovieToDelete(null);
    } catch {
      // Pesan kegagalan disimpan dan ditampilkan dari state Redux.
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#181a1c]">
      <Navbar />

      <main className="w-full flex-1 px-5 pb-16 pt-24 md:px-8 md:pt-28 lg:px-[60px]">
        <section aria-labelledby="my-list-title">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4 md:mb-8">
            <div>
              <h1 id="my-list-title" className="text-xl font-semibold text-white md:text-2xl">
                Daftar Saya
              </h1>
              <p className="mt-2 text-xs text-[#91969a] sm:text-sm">
                {movies.length} tontonan tersimpan · Kelola koleksimu dengan mudah
              </p>
            </div>

            <button
              type="button"
              onClick={openCreateForm}
              className="flex items-center gap-2 rounded-full bg-[#0f1e93] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#182bb8]"
            >
              <AppIcon name="plus" className="h-4 w-4" />
              Tambah Film
            </button>
          </div>

          {error && (
            <div role="alert" className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              <span>{error}</span>
              <button type="button" onClick={() => dispatch(fetchMovies())} className="rounded-full border border-red-300/40 px-4 py-1.5 text-xs font-semibold transition hover:bg-red-400/10">
                Coba Lagi
              </button>
            </div>
          )}

          {status === "loading" && movies.length === 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6" aria-label="Memuat daftar film">
              {Array.from({ length: 6 }, (_, index) => (
                <div key={index} className="aspect-[2/3] animate-pulse rounded-lg bg-[#22282a]" />
              ))}
            </div>
          ) : movies.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {movies.map((movie) => (
                <MyListItem
                  key={movie.id}
                  movie={movie}
                  onEdit={openEditForm}
                  onDelete={setMovieToDelete}
                />
              ))}
            </div>
          ) : (
            <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#22282a]/40 p-8 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#3254ff]/15 text-[#6d88ff]">
                <AppIcon name="plus" className="h-7 w-7" />
              </div>
              <h2 className="mt-4 text-lg font-semibold text-white">Daftarmu masih kosong</h2>
              <p className="mt-2 max-w-sm text-sm leading-6 text-[#91969a]">
                Tambahkan film atau series pertama untuk mulai membuat koleksi pribadi.
              </p>
              <button type="button" onClick={openCreateForm} className="mt-5 rounded-full bg-[#0f1e93] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#182bb8]">
                Tambah Sekarang
              </button>
            </div>
          )}
        </section>
      </main>

      <Footer />

      {formOpen && (
        <MovieFormModal
          movie={editorMovie}
          posterOptions={myListMovies}
          onClose={() => {
            setFormOpen(false);
            setEditorMovie(null);
          }}
          onSubmit={saveMovie}
        />
      )}

      {movieToDelete && (
        <DeleteMovieModal
          movie={movieToDelete}
          error={error}
          onClose={() => setMovieToDelete(null)}
          onConfirm={deleteMovie}
        />
      )}
    </div>
  );
}

export default MyListPage;
