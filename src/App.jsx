import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router";

import HomePage from "./pages/HomePage";
import FilmPage from "./pages/FilmPage";
import MyListPage from "./pages/MyListPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import SeriesPage from "./pages/SeriesPage";
import ProfilePage from "./pages/ProfilePage";
import PremiumPage from "./pages/PremiumPage";
import PaymentPage from "./pages/PaymentPage";
import PremiumProvider from "./context/PremiumProvider";

function App() {
  return (
    <PremiumProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/series" element={<SeriesPage />} />
          <Route path="/film" element={<FilmPage />} />
          <Route path="/daftar-saya" element={<MyListPage />} />
          <Route path="/profil" element={<ProfilePage />} />
          <Route path="/premium" element={<PremiumPage />} />
          <Route path="/pembayaran" element={<PaymentPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </PremiumProvider>
  );
}

export default App;
