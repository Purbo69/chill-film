import { useNavigate } from "react-router";

import Footer from "../components/layout/Footer";
import Navbar from "../components/layout/Navbar";
import AppIcon from "../components/ui/AppIcon";
import { premiumPlans } from "../data/premiumPlans";

const benefits = [
  { icon: "download", label: <>Download Konten<br />Pilihan</> },
  { icon: "adsOff", label: "Tidak Ada Iklan" },
  { icon: "filmReel", label: "Tonton Semua Konten" },
  { icon: "badge4k", label: <>Kualitas Maksimal<br />Sampai Dengan 4K</> },
  { icon: "devices", label: <>Tonton di TV, Tablet,<br />Mobile, dan Laptop</> },
  { icon: "subtitles", label: <>Subtitle Untuk Konten<br />Pilihan</> },
];

function PlanCard({ plan, onChoose }) {
  return (
    <article className="flex min-h-[330px] flex-col rounded-xl bg-gradient-to-br from-[#536deb] to-[#1833d2] p-5 text-white shadow-xl sm:p-6">
      <span className="self-start rounded-full bg-[#3d4961] px-4 py-2 text-sm">{plan.name}</span>
      <p className="mt-6 text-xs">Mulai dari {plan.priceLabel}</p>
      <p className="mt-2 text-xs">{plan.accounts}</p>
      <ul className="mt-6 space-y-3 text-xs">
        {["Tidak ada iklan", plan.quality, "Download konten pilihan"].map((item) => <li key={item} className="flex items-center gap-2"><AppIcon name="check" className="h-4 w-4 flex-none" />{item}</li>)}
      </ul>
      <div className="mt-auto border-t border-white/20 pt-5">
        <button type="button" onClick={() => onChoose(plan.id)} className="w-full rounded-full bg-white py-3 text-xs font-semibold text-[#132ba8] transition hover:bg-gray-100">Langganan</button>
        <p className="mt-2 text-center text-[9px]">Syarat dan Ketentuan Berlaku</p>
      </div>
    </article>
  );
}

function PremiumPage() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col bg-[#181a1c] text-white">
      <Navbar />
      <main className="flex-1 pt-16">
        <section className="px-5 py-16 text-center md:px-8 md:py-24 lg:px-[60px]">
          <h1 className="text-2xl font-semibold md:text-3xl">Kenapa Harus Berlangganan?</h1>
          <div className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 sm:gap-x-16">
            {benefits.map((benefit) => (
              <div key={benefit.icon} className="flex flex-col items-center">
                <AppIcon name={benefit.icon} className="h-8 w-8" />
                <p className="mt-4 text-xs leading-relaxed text-[#e7e7e7] sm:text-sm">{benefit.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[#22282a] px-5 py-12 md:px-8 lg:px-[60px]">
          <div className="text-center">
            <h2 className="text-2xl font-semibold md:text-3xl">Pilih Paketmu</h2>
            <p className="mt-2 text-xs text-[#c1c2c4] sm:text-sm">Temukan paket sesuai kebutuhanmu!</p>
          </div>
          <div className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-3">
            {premiumPlans.map((plan) => <PlanCard key={plan.id} plan={plan} onChoose={(id) => navigate(`/pembayaran?paket=${id}`)} />)}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default PremiumPage;
