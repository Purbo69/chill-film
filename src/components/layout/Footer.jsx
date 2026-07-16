import logoImage from "../../assets/icons/logo.png";

const genreLinks = [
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

const helpLinks = [
  "FAQ",
  "Kontak Kami",
  "Privasi",
  "Syarat & Ketentuan",
];

function FooterItem({ children }) {
  return (
    <span className="text-sm text-[#c1c2c4]">
      {children}
    </span>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#181a1c]">
      <div className="grid w-full gap-10 px-5 py-12 md:px-8 lg:grid-cols-[280px_1fr_220px] lg:px-[60px]">
        <div>
          <div className="flex items-center gap-2">
            <img
              src={logoImage}
              alt=""
              className="h-8 w-8 object-contain"
            />

            <span className="font-londrina text-3xl text-white">
              CHILL
            </span>
          </div>

          <p className="mt-4 text-sm text-[#c1c2c4]">
            ©2026 CHILL All Rights Reserved.
          </p>
        </div>

        <div>
          <h2 className="mb-4 font-semibold text-white">
            Genre
          </h2>

          <div className="grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3 lg:grid-cols-4">
            {genreLinks.map((genre) => (
              <FooterItem key={genre}>
                {genre}
              </FooterItem>
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-4 font-semibold text-white">
            Bantuan
          </h2>

          <div className="flex flex-col gap-3">
            {helpLinks.map((link) => (
              <FooterItem key={link}>
                {link}
              </FooterItem>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
