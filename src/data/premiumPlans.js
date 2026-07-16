export const premiumPlans = [
  {
    id: "individual",
    name: "Individual",
    price: 49900,
    priceLabel: "Rp49.990/bulan",
    accounts: "1 Akun",
    quality: "Kualitas 720p",
  },
  {
    id: "duo",
    name: "Berdua",
    price: 79900,
    priceLabel: "Rp79.990/bulan",
    accounts: "2 Akun",
    quality: "Kualitas 1080p",
  },
  {
    id: "family",
    name: "Keluarga",
    price: 159900,
    priceLabel: "Rp159.990/bulan",
    accounts: "5-7 Akun",
    quality: "Kualitas 4K",
  },
];

export function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function getPremiumPlan(id) {
  return premiumPlans.find((plan) => plan.id === id) || premiumPlans[0];
}
