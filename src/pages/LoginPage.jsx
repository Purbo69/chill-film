import { useState } from "react";
import { Link, useNavigate } from "react-router";

import loginBackground from "../assets/backgrounds/login-bg.jpg";

import AuthCard from "../components/auth/AuthCard";
import AuthHeader from "../components/auth/AuthHeader";
import AuthLayout from "../components/auth/AuthLayout";
import Button from "../components/ui/Button";
import Divider from "../components/ui/Divider";
import GoogleButton from "../components/ui/GoogleButton";
import InputField from "../components/ui/InputField";
import PasswordToggle from "../components/ui/PasswordToggle";

function LoginPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    navigate("/");
  }

  return (
    <AuthLayout backgroundImage={loginBackground}>
      <AuthCard>
        <AuthHeader
          title="Masuk"
          subtitle="Selamat datang kembali!"
        />

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5"
        >
          <InputField
            label="Username"
            id="login-username"
            name="username"
            placeholder="Masukkan username"
            value={form.username}
            onChange={handleChange}
            autoComplete="username"
            required
          />

          <InputField
            label="Kata Sandi"
            id="login-password"
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Masukkan kata sandi"
            value={form.password}
            onChange={handleChange}
            autoComplete="current-password"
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

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <p className="text-[#c1c2c4]">
              Belum punya akun?{" "}
              <Link
                to="/register"
                className="text-white hover:underline"
              >
                Daftar
              </Link>
            </p>

            <button
              type="button"
              className="text-white hover:underline"
            >
              Lupa kata sandi?
            </button>
          </div>

          <Button type="submit">
            Masuk
          </Button>

          <Divider />

          <GoogleButton />
        </form>
      </AuthCard>
    </AuthLayout>
  );
}

export default LoginPage;
