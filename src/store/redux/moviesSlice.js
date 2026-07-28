import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import {
  addMovie as addMovieApi,
  deleteMovie as deleteMovieApi,
  getMovies,
  updateMovie as updateMovieApi,
} from "../../services/api/moviesApi";

const initialState = {
  items: [],
  status: "idle",
  mutationStatus: "idle",
  error: null,
};

const fetchMovies = createAsyncThunk(
  "movies/fetchMovies",
  async (_, { rejectWithValue }) => {
    try {
      return await getMovies();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
  {
    condition: (_, { getState }) => getState().movies.status !== "loading",
  },
);

const createMovie = createAsyncThunk(
  "movies/createMovie",
  async (movieData, { rejectWithValue }) => {
    try {
      return await addMovieApi(movieData);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

const editMovie = createAsyncThunk(
  "movies/editMovie",
  async ({ id, movieData }, { rejectWithValue }) => {
    try {
      return await updateMovieApi(id, movieData);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

const removeMovie = createAsyncThunk(
  "movies/removeMovie",
  async (id, { rejectWithValue }) => {
    try {
      await deleteMovieApi(id);
      return id;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

const moviesSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {
    clearMoviesError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Gagal mengambil daftar film.";
      })
      .addCase(createMovie.pending, (state) => {
        state.mutationStatus = "loading";
        state.error = null;
      })
      .addCase(createMovie.fulfilled, (state, action) => {
        state.mutationStatus = "succeeded";
        state.items.unshift(action.payload);
      })
      .addCase(createMovie.rejected, (state, action) => {
        state.mutationStatus = "failed";
        state.error = action.payload || "Gagal menambahkan film.";
      })
      .addCase(editMovie.pending, (state) => {
        state.mutationStatus = "loading";
        state.error = null;
      })
      .addCase(editMovie.fulfilled, (state, action) => {
        state.mutationStatus = "succeeded";
        const movieIndex = state.items.findIndex(
          (movie) => movie.id === action.payload.id,
        );
        if (movieIndex !== -1) state.items[movieIndex] = action.payload;
      })
      .addCase(editMovie.rejected, (state, action) => {
        state.mutationStatus = "failed";
        state.error = action.payload || "Gagal memperbarui film.";
      })
      .addCase(removeMovie.pending, (state) => {
        state.mutationStatus = "loading";
        state.error = null;
      })
      .addCase(removeMovie.fulfilled, (state, action) => {
        state.mutationStatus = "succeeded";
        state.items = state.items.filter(
          (movie) => movie.id !== action.payload,
        );
      })
      .addCase(removeMovie.rejected, (state, action) => {
        state.mutationStatus = "failed";
        state.error = action.payload || "Gagal menghapus film.";
      });
  },
});

const selectMovies = (state) => state.movies.items;
const selectMoviesStatus = (state) => state.movies.status;
const selectMoviesError = (state) => state.movies.error;

export {
  createMovie,
  editMovie,
  fetchMovies,
  removeMovie,
  selectMovies,
  selectMoviesError,
  selectMoviesStatus,
};
export const { clearMoviesError } = moviesSlice.actions;
export default moviesSlice.reducer;
