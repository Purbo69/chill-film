import { useEffect, useRef, useState } from "react";
import AppIcon from "../ui/AppIcon";

const genres = [
  "Aksi",
  "Anak-anak",
  "Anime",
  "Britania",
  "Drama",
  "Fantasi Ilmiah & Fantasi",
  "Kejahatan",
  "KDrama",
  "Komedi",
  "Petualangan",
  "Perang",
  "Romantis",
  "Sains & Alam",
  "Thriller",
];

function GenreDropdown() {
  const dropdownRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedGenre, setSelectedGenre] = useState(null);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    function closeOnOutsideClick(event) {
      if (!dropdownRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    }

    function closeOnEscape(event) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  function selectGenre(genre) {
    setSelectedGenre(genre);
    setIsOpen(false);
  }

  return (
    <div
      ref={dropdownRef}
      className="absolute left-5 top-20 z-30 md:left-8 md:top-24 lg:left-[60px]"
    >
      <button
        type="button"
        onClick={() => setIsOpen((value) => !value)}
        className="flex h-9 min-w-24 items-center justify-between gap-3 rounded-md bg-[#22282a] px-3 text-xs font-medium text-white shadow-lg transition hover:bg-[#303638]"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span>{selectedGenre || "Genre"}</span>

        <AppIcon name="chevronDown" className={`h-4 w-4 flex-none transition ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-label="Pilih genre"
          className="grid w-[300px] grid-flow-col grid-rows-7 gap-x-5 rounded-md bg-[#22282a] p-2 text-xs text-white shadow-2xl ring-1 ring-black/20 sm:w-[340px]"
        >
          {genres.map((genre) => (
            <button
              key={genre}
              type="button"
              role="option"
              aria-selected={selectedGenre === genre}
              onClick={() => selectGenre(genre)}
              className={`rounded px-2 py-2 text-left transition hover:bg-white/10 ${
                selectedGenre === genre ? "bg-white/10 font-semibold" : ""
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default GenreDropdown;
