import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import AppIcon from "../ui/AppIcon";
import MovieCard from "./MovieCard";

const EMPTY_FORM = {
  title: "",
  image: "",
  posterId: "",
  badge: "",
  contentType: "film",
  ageRating: "13+",
  genres: "Drama",
  topTen: false,
};

function MyListItem({ movie, onEdit, onDelete }) {
  return (
    <div className="overflow-hidden rounded-lg bg-[#22282a] shadow-lg ring-1 ring-white/5">
      <MovieCard {...movie} variant="portrait" layout="grid" />

      <div className="flex items-center justify-between gap-2 border-t border-white/10 p-2">
        <p className="min-w-0 truncate px-1 text-xs font-medium text-white">
          {movie.title}
        </p>

        <div className="flex flex-none gap-1">
          <button
            type="button"
            onClick={() => onEdit(movie)}
            className="rounded-md p-2 text-[#c1c2c4] transition hover:bg-white/10 hover:text-white"
            aria-label={`Edit ${movie.title}`}
            title="Edit"
          >
            <AppIcon name="pencil" className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(movie)}
            className="rounded-md p-2 text-[#c1c2c4] transition hover:bg-red-500/15 hover:text-red-400"
            aria-label={`Hapus ${movie.title}`}
            title="Hapus"
          >
            <AppIcon name="trash" className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-medium text-[#c1c2c4]">
        {label}
      </span>
      {children}
    </label>
  );
}

function MovieFormModal({ movie, posterOptions, onClose, onSubmit }) {
  const [form, setForm] = useState(() => ({
    ...EMPTY_FORM,
    image: posterOptions[0]?.image || "",
    posterId: posterOptions[0]?.id || "",
    ...movie,
    genres: Array.isArray(movie?.genres)
      ? movie.genres.join(", ")
      : movie?.genres || EMPTY_FORM.genres,
  }));
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function closeOnEscape(event) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  function updateField(event) {
    const { name, type, value, checked } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
      ...(name === "image" ? { posterId: "" } : {}),
    }));
    setError("");
  }

  function choosePoster(event) {
    const selected = posterOptions.find(
      (option) => option.id === event.target.value,
    );
    if (!selected) return;
    setForm((current) => ({
      ...current,
      image: selected.image,
      posterId: selected.id,
    }));
  }

  async function submitForm(event) {
    event.preventDefault();

    if (!form.title.trim() || !form.image.trim()) {
      setError("Judul dan poster wajib diisi.");
      return;
    }

    const genres = form.genres
      .split(",")
      .map((genre) => genre.trim())
      .filter(Boolean);

    setSaving(true);
    try {
      await onSubmit({
        ...form,
        title: form.title.trim(),
        image: form.image.trim(),
        badge: form.badge.trim(),
        genres: genres.length > 0 ? genres : ["Drama"],
      });
    } catch (requestError) {
      setError(
        typeof requestError === "string"
          ? requestError
          : requestError.message || "Data gagal disimpan.",
      );
      setSaving(false);
    }
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[20000] flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      role="presentation"
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="movie-form-title"
        className="my-auto w-full max-w-2xl rounded-2xl border border-white/10 bg-[#181a1c] p-5 text-white shadow-2xl sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6d88ff]">
              Kelola koleksi
            </p>
            <h2 id="movie-form-title" className="mt-1 text-xl font-semibold sm:text-2xl">
              {movie ? "Edit Film atau Series" : "Tambah Film atau Series"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-[#22282a] p-2 text-[#c1c2c4] transition hover:text-white"
            aria-label="Tutup form"
          >
            <AppIcon name="close" />
          </button>
        </div>

        <form onSubmit={submitForm} className="mt-6 grid gap-5 sm:grid-cols-[150px_1fr]">
          <div>
            <div className="aspect-[2/3] overflow-hidden rounded-lg bg-[#22282a] ring-1 ring-white/10">
              {form.image ? (
                <img src={form.image} alt="Pratinjau poster" className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center p-4 text-center text-xs text-[#91969a]">
                  Pratinjau poster
                </div>
              )}
            </div>
            <select
              defaultValue=""
              onChange={choosePoster}
              className="mt-3 w-full rounded-md border border-white/15 bg-[#22282a] px-3 py-2 text-xs outline-none focus:border-[#6d88ff]"
              aria-label="Pilih poster yang tersedia"
            >
              <option value="" disabled>Pilih poster</option>
              {posterOptions.map((option) => (
                <option key={option.id} value={option.id}>{option.title}</option>
              ))}
            </select>
          </div>

          <div className="grid content-start gap-4">
            <Field label="Judul">
              <input
                name="title"
                value={form.title}
                onChange={updateField}
                placeholder="Contoh: Ted Lasso"
                className="w-full rounded-md border border-white/15 bg-[#22282a] px-3 py-2.5 text-sm outline-none transition focus:border-[#6d88ff]"
              />
            </Field>

            <Field label="URL poster">
              <input
                name="image"
                value={form.image}
                onChange={updateField}
                placeholder="https://..."
                className="w-full rounded-md border border-white/15 bg-[#22282a] px-3 py-2.5 text-sm outline-none transition focus:border-[#6d88ff]"
              />
            </Field>

            <div className="grid grid-cols-2 gap-3">
              <Field label="Kategori">
                <select
                  name="contentType"
                  value={form.contentType}
                  onChange={updateField}
                  className="w-full rounded-md border border-white/15 bg-[#22282a] px-3 py-2.5 text-sm outline-none focus:border-[#6d88ff]"
                >
                  <option value="film">Film</option>
                  <option value="series">Series</option>
                </select>
              </Field>
              <Field label="Batas usia">
                <select
                  name="ageRating"
                  value={form.ageRating}
                  onChange={updateField}
                  className="w-full rounded-md border border-white/15 bg-[#22282a] px-3 py-2.5 text-sm outline-none focus:border-[#6d88ff]"
                >
                  <option value="SU">SU</option>
                  <option value="7+">7+</option>
                  <option value="13+">13+</option>
                  <option value="16+">16+</option>
                  <option value="18+">18+</option>
                </select>
              </Field>
            </div>

            <Field label="Genre (pisahkan dengan koma)">
              <input
                name="genres"
                value={form.genres}
                onChange={updateField}
                placeholder="Drama, Komedi"
                className="w-full rounded-md border border-white/15 bg-[#22282a] px-3 py-2.5 text-sm outline-none transition focus:border-[#6d88ff]"
              />
            </Field>

            <Field label="Label opsional">
              <input
                name="badge"
                value={form.badge}
                onChange={updateField}
                placeholder="Contoh: Episode Baru"
                className="w-full rounded-md border border-white/15 bg-[#22282a] px-3 py-2.5 text-sm outline-none transition focus:border-[#6d88ff]"
              />
            </Field>

            <label className="flex cursor-pointer items-center gap-3 text-sm text-[#c1c2c4]">
              <input
                type="checkbox"
                name="topTen"
                checked={form.topTen}
                onChange={updateField}
                className="h-4 w-4 accent-[#3254ff]"
              />
              Tandai sebagai Top 10
            </label>

            {error && <p className="text-xs text-red-400">{error}</p>}

            <div className="mt-1 flex justify-end gap-3">
              <button type="button" onClick={onClose} className="rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold transition hover:bg-white/10">
                Batal
              </button>
              <button disabled={saving} type="submit" className="rounded-full bg-[#0f1e93] px-5 py-2.5 text-sm font-semibold transition hover:bg-[#182bb8] disabled:cursor-wait disabled:opacity-60">
                {saving
                  ? "Menyimpan..."
                  : movie
                    ? "Simpan Perubahan"
                    : "Tambah ke Daftar"}
              </button>
            </div>
          </div>
        </form>
      </section>
    </div>,
    document.body,
  );
}

function DeleteMovieModal({ movie, error, onClose, onConfirm }) {
  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  return createPortal(
    <div className="fixed inset-0 z-[20000] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <section role="alertdialog" aria-modal="true" aria-labelledby="delete-movie-title" className="w-full max-w-md rounded-2xl border border-white/10 bg-[#181a1c] p-6 text-white shadow-2xl">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-500/15 text-red-400">
          <AppIcon name="trash" className="h-6 w-6" />
        </div>
        <h2 id="delete-movie-title" className="mt-5 text-xl font-semibold">Hapus dari Daftar Saya?</h2>
        <p className="mt-2 text-sm leading-6 text-[#c1c2c4]">
          “{movie.title}” akan dihapus dari koleksi yang tersimpan di perangkat ini.
        </p>
        {error && <p className="mt-3 text-sm text-red-400">{error}</p>}
        <div className="mt-6 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold transition hover:bg-white/10">Batal</button>
          <button type="button" onClick={onConfirm} className="rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold transition hover:bg-red-500">Hapus</button>
        </div>
      </section>
    </div>,
    document.body,
  );
}

export { DeleteMovieModal, MovieFormModal, MyListItem };
