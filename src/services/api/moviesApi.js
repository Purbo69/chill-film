import { myListMovies } from "../../data/movies";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

function getEndpoint(path = "") {
  if (!API_BASE_URL) {
    throw new Error(
      "VITE_API_BASE_URL belum diatur. Salin .env.example menjadi .env.",
    );
  }
  return `${API_BASE_URL.replace(/\/$/, "")}/movies${path}`;
}

async function request(path = "", options = {}) {
  let response;

  try {
    response = await fetch(getEndpoint(path), {
      headers: { "Content-Type": "application/json", ...options.headers },
      ...options,
    });
  } catch {
    throw new Error(
      "Mock API tidak dapat dihubungi. Jalankan `npm run api` terlebih dahulu.",
    );
  }

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.message || "Permintaan API gagal diproses.");
  }
  return data;
}

function hydrateMovie(movie) {
  const catalogMovie = myListMovies.find(
    (item) => item.id === movie.posterId,
  );
  return {
    ...movie,
    image: movie.image || catalogMovie?.image || myListMovies[0].image,
    genres: Array.isArray(movie.genres)
      ? movie.genres
      : String(movie.genres || "")
          .split(",")
          .map((genre) => genre.trim())
          .filter(Boolean),
  };
}

function serializeMovie(movie) {
  const catalogMovie = myListMovies.find(
    (item) => item.image === movie.image,
  );
  const serializedMovie = {
    ...movie,
    posterId: catalogMovie?.id || movie.posterId || "",
    genres: Array.isArray(movie.genres)
      ? movie.genres.join(", ")
      : movie.genres,
  };

  if (catalogMovie) delete serializedMovie.image;
  return serializedMovie;
}

async function getMovies() {
  const movies = await request();
  return movies.map(hydrateMovie);
}

async function addMovie(movie) {
  const createdMovie = await request("", {
    method: "POST",
    body: JSON.stringify(serializeMovie(movie)),
  });
  return hydrateMovie(createdMovie);
}

async function updateMovie(id, movie) {
  const updatedMovie = await request(`/${id}`, {
    method: "PUT",
    body: JSON.stringify(serializeMovie(movie)),
  });
  return hydrateMovie(updatedMovie);
}

async function deleteMovie(id) {
  return request(`/${id}`, { method: "DELETE" });
}

export { addMovie, deleteMovie, getMovies, updateMovie };
