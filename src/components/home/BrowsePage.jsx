import Footer from "../layout/Footer";
import Navbar from "../layout/Navbar";
import HeroSection from "./HeroSection";
import MovieRow from "./MovieRow";

function BrowsePage({ hero, sections, contentType }) {
  return (
    <div className="min-h-screen bg-[#181a1c]">
      <Navbar />

      <HeroSection {...hero} showGenreSelector />

      <main className="w-full px-5 pb-16 md:px-8 lg:px-[60px]">
        {sections.map((section) => (
          <MovieRow key={section.title} {...section} contentType={contentType} />
        ))}
      </main>

      <Footer />
    </div>
  );
}

export default BrowsePage;
