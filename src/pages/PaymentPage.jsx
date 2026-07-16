import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";

import Footer from "../components/layout/Footer";
import Navbar from "../components/layout/Navbar";
import AppIcon from "../components/ui/AppIcon";
import { usePremium } from "../context/PremiumContext";
import { formatRupiah, getPremiumPlan } from "../data/premiumPlans";

const PAYMENT_CODE = "3KDJ5XFOV";
const ADMIN_FEE = 3000;

function PaymentPlanCard({ plan }) {
  return (
    <article className="flex min-h-[330px] flex-col rounded-xl bg-gradient-to-br from-[#536deb] to-[#1833d2] p-5 text-white shadow-xl">
      <span className="self-start rounded-full bg-[#3d4961] px-4 py-2 text-sm">{plan.name}</span>
      <p className="mt-6 text-xs">Mulai dari {plan.priceLabel}</p>
      <p className="mt-2 text-xs">{plan.accounts}</p>
      <ul className="mt-6 space-y-3 text-xs">{["Tidak ada iklan", plan.quality, "Download konten pilihan"].map((item) => <li key={item} className="flex items-center gap-2"><AppIcon name="check" className="h-4 w-4 flex-none" />{item}</li>)}</ul>
      <div className="mt-auto border-t border-white/20 pt-5"><div className="rounded-full bg-white py-3 text-center text-xs font-semibold text-[#132ba8]">Langganan</div><p className="mt-2 text-center text-[9px]">Syarat dan Ketentuan Berlaku</p></div>
    </article>
  );
}

function CardBrands() {
  return (
    <span className="flex items-center gap-1.5" aria-hidden="true">
      <span className="rounded bg-white px-1.5 py-0.5 text-[8px] font-black italic tracking-tight text-[#1434cb]">VISA</span>
      <span className="relative h-4 w-6"><span className="absolute left-0 top-0.5 h-3.5 w-3.5 rounded-full bg-[#eb001b]" /><span className="absolute right-0 top-0.5 h-3.5 w-3.5 rounded-full bg-[#f79e1b] opacity-90" /></span>
      <span className="flex overflow-hidden rounded bg-white p-0.5"><i className="h-3 w-1.5 bg-[#1686c9]" /><i className="h-3 w-1.5 bg-[#e62b33]" /><i className="h-3 w-1.5 bg-[#169c54]" /></span>
      <span className="rounded bg-[#2a86c7] px-1 py-0.5 text-[7px] font-bold text-white">AMEX</span>
    </span>
  );
}

function BcaMark() {
  return <span className="inline-flex items-center gap-1 rounded-full bg-[#1686c9] px-2 py-1 text-[8px] font-bold text-white"><span className="h-2 w-2 rotate-45 rounded-[2px] border border-white" />BCA</span>;
}

function Countdown({ seconds }) {
  const hours = Math.floor(seconds / 3600).toString().padStart(2, "0");
  const minutes = Math.floor((seconds % 3600) / 60).toString().padStart(2, "0");
  const secs = (seconds % 60).toString().padStart(2, "0");
  return <div className="flex items-center justify-center gap-3"><span className="rounded-md bg-[#303638] px-4 py-3"><strong>{hours}</strong> Jam</span><b>:</b><span className="rounded-md bg-[#303638] px-4 py-3"><strong>{minutes}</strong> Menit</span><b>:</b><span className="rounded-md bg-[#303638] px-4 py-3"><strong>{secs}</strong> Detik</span></div>;
}

function PaymentPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { activatePremium } = usePremium();
  const plan = getPremiumPlan(searchParams.get("paket"));
  const [method, setMethod] = useState("card");
  const [voucher, setVoucher] = useState("");
  const [discount, setDiscount] = useState(0);
  const [step, setStep] = useState("summary");
  const [seconds, setSeconds] = useState(15 * 60);
  const total = plan.price + ADMIN_FEE - discount;

  useEffect(() => {
    if (step !== "instructions") return undefined;
    if (seconds === 0) return undefined;
    const timer = window.setTimeout(() => setSeconds((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [seconds, step]);

  function applyVoucher() {
    setDiscount(voucher.trim().toUpperCase() === "CHILL10" ? Math.round(plan.price * 0.1) : 0);
  }

  function pay() {
    if (step === "summary" && method === "bca") {
      setStep("instructions");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    activatePremium();
    navigate("/profil", { replace: true });
  }

  const purchaseDate = new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "long", year: "numeric" }).format(new Date());

  return (
    <div className="flex min-h-screen flex-col bg-[#181a1c] text-white">
      <Navbar />
      <main className="w-full flex-1 px-5 pb-20 pt-28 md:px-8 md:pt-36 lg:px-[60px]">
        {step === "instructions" && <section className="mb-10 rounded-xl bg-[#22282a] p-6 text-center text-xs text-[#d7d7d7]"><p className="mb-4">Lakukan Pembayaran Sebelum</p><Countdown seconds={seconds} /></section>}

        <h1 className="text-2xl font-semibold md:text-3xl">Ringkasan Pembayaran</h1>
        <div className="mt-8 grid items-start gap-10 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-16">
          <PaymentPlanCard plan={plan} />

          <section>
            <h2 className="text-sm font-medium">Metode Pembayaran</h2>
            {step === "summary" ? (
              <>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <label className={`flex cursor-pointer items-center gap-3 rounded-md border p-3 text-xs ${method === "card" ? "border-white" : "border-white/40"}`}><input className="accent-[#3254ff]" type="radio" name="method" checked={method === "card"} onChange={() => setMethod("card")} /><CardBrands />Kartu Debit/Kredit</label>
                  <label className={`flex cursor-pointer items-center gap-3 rounded-md border p-3 text-xs ${method === "bca" ? "border-white" : "border-white/40"}`}><input className="accent-[#3254ff]" type="radio" name="method" checked={method === "bca"} onChange={() => setMethod("bca")} /><BcaMark />BCA Virtual Account</label>
                </div>

                <label className="mt-5 block text-sm">Kode Voucher (Jika ada)</label>
                <div className="mt-3 flex gap-3"><input value={voucher} onChange={(event) => setVoucher(event.target.value)} placeholder="Masukkan kode voucher" className="min-w-0 flex-1 rounded-md border border-white/50 bg-transparent px-4 py-3 text-xs outline-none focus:border-white" /><button type="button" onClick={applyVoucher} className="rounded-full bg-[#303638] px-6 text-xs font-semibold hover:bg-[#3d4142]">Gunakan</button></div>
                {discount > 0 && <p className="mt-2 text-xs text-green-400">Voucher CHILL10 berhasil digunakan.</p>}
              </>
            ) : (
              <div className="mt-3">
                <div className="flex items-center gap-3 rounded-md border border-white/60 p-3 text-xs"><input className="accent-[#3254ff]" type="radio" checked readOnly /><BcaMark />BCA Virtual Account</div>
                <dl className="mt-5 space-y-3 text-xs text-[#c1c2c4]"><div className="flex justify-between"><dt>Tanggal Pembelian</dt><dd className="text-white">{purchaseDate}</dd></div><div className="flex justify-between"><dt>Kode Pembayaran</dt><dd className="flex items-center gap-2 text-white">{PAYMENT_CODE}<button type="button" onClick={() => navigator.clipboard?.writeText(PAYMENT_CODE)} className="rounded p-1 text-[#6d88ff] transition hover:bg-white/10" aria-label="Salin kode pembayaran"><AppIcon name="copy" className="h-4 w-4" /></button></dd></div></dl>
              </div>
            )}

            <h2 className="mt-6 text-sm font-medium">Ringkasan Transaksi</h2>
            <dl className="mt-4 max-w-xl space-y-3 text-xs text-[#c1c2c4]"><div className="flex justify-between"><dt>Paket Premium {plan.name}</dt><dd className="text-white">{formatRupiah(plan.price)}</dd></div><div className="flex justify-between"><dt>Biaya Admin</dt><dd className="text-white">{formatRupiah(ADMIN_FEE)}</dd></div>{discount > 0 && <div className="flex justify-between text-green-400"><dt>Diskon Voucher</dt><dd>-{formatRupiah(discount)}</dd></div>}<div className="flex justify-between text-sm"><dt>Total Pembayaran</dt><dd className="font-semibold text-white">{formatRupiah(total)}</dd></div></dl>

            {step === "instructions" && <div className="mt-7 text-xs leading-relaxed text-[#c1c2c4]"><h2 className="mb-3 text-sm font-medium text-white">Tata Cara Pembayaran</h2><ol className="list-decimal space-y-1 pl-5"><li>Buka aplikasi BCA Mobile Banking atau akses BCA Internet Banking.</li><li>Login ke akun Anda.</li><li>Pilih menu Transfer atau Pembayaran.</li><li>Pilih opsi Virtual Account.</li><li>Masukkan nomor virtual account dan konfirmasi pembayaran.</li></ol></div>}

            <button type="button" onClick={pay} disabled={seconds === 0} className="mt-6 rounded-full bg-[#0f1e93] px-7 py-3 text-xs font-semibold transition hover:bg-[#182bb8] disabled:opacity-50">Bayar</button>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default PaymentPage;
