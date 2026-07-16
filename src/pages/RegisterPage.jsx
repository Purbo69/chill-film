import { useState } from "react";
import { Link, useNavigate } from "react-router";

import registerBackground from "../assets/backgrounds/register-bg.jpg";

import AuthCard from "../components/auth/AuthCard";
import AuthHeader from "../components/auth/AuthHeader";
import AuthLayout from "../components/auth/AuthLayout";
import Button from "../components/ui/Button";
import Divider from "../components/ui/Divider";
import GoogleButton from "../components/ui/GoogleButton";
import InputField from "../components/ui/InputField";
import PasswordToggle from "../components/ui/PasswordToggle";

function RegisterPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] =
    useState(false);

  const [
    showConfirmPassword,
    setShowConfirmPassword,
  ] = useState(false);

  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));

    setError("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (form.password !== form.confirmPassword) {
      setError("Konfirmasi kata sandi tidak sama.");
      return;
    }

    navigate("/login");
  }

  return (
    <AuthLayout backgroundImage={registerBackground}>
      <AuthCard>
        <AuthHeader
          title="Daftar"
          subtitle="Selamat datang!"
        />

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5"
        >
          <InputField
            label="Username"
            id="register-username"
            name="username"
            placeholder="Masukkan username"
            value={form.username}
            onChange={handleChange}
            autoComplete="username"
            required
          />

          <InputField
            label="Kata Sandi"
            id="register-password"
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Masukkan kata sandi"
            value={form.password}
            onChange={handleChange}
            autoComplete="new-password"
            required
            rightElement={
              <PasswordToggle
                visible={showPassword}
                onClick={() =>
                  setShowPassword(
                    (previousValue) => !previousValue,
                  )
                }
              />
            }
          />

          <InputField
            label="Konfirmasi Kata Sandi"
            id="register-confirm-password"
            name="confirmPassword"
            type={
              showConfirmPassword
                ? "text"
                : "password"
            }
            placeholder="Masukkan ulang kata sandi"
            value={form.confirmPassword}
            onChange={handleChange}
            autoComplete="new-password"
            required
            error={error}
            rightElement={
              <PasswordToggle
                visible={showConfirmPassword}
                onClick={() =>
                  setShowConfirmPassword(
                    (previousValue) => !previousValue,
                  )
                }
              />
            }
          />

          <p className="text-xs text-[#c1c2c4]">
            Sudah punya akun?{" "}
            <Link
              to="/login"
              className="text-white hover:underline"
            >
              Masuk
            </Link>
          </p>

          <Button type="submit">
            Daftar
          </Button>

          <Divider />

          <GoogleButton>
            Daftar dengan Google
          </GoogleButton>
        </form>
      </AuthCard>
    </AuthLayout>
  );
}

export default RegisterPage;
