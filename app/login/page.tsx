"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { type FormEvent, useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  UserRound,
} from "lucide-react";

const AUTH_SESSION_KEY = "dollfit-auth-session";
const DEV_BYPASS_TOKEN_KEY = "dollfit-dev-bypass-token";

type AuthTab = "login" | "register";
type AuthMode =
  | "login"
  | "register"
  | "google"
  | "facebook"
  | "apple"
  | "demo"
  | "dev-bypass";

export default function LoginPage() {
  const router = useRouter();
  const [showIntroLoader, setShowIntroLoader] = useState(true);
  const [introBarActive, setIntroBarActive] = useState(false);
  const [authTab, setAuthTab] = useState<AuthTab>("login");
  const [authError, setAuthError] = useState<string | null>(null);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [registerName, setRegisterName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [registerConfirmPassword, setRegisterConfirmPassword] = useState("");
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [showRegisterConfirmPassword, setShowRegisterConfirmPassword] =
    useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setIntroBarActive(true);
    });
    const timer = window.setTimeout(() => {
      setShowIntroLoader(false);
    }, 1000);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, []);

  const proceedAfterAuth = (mode: AuthMode, meta?: Record<string, string>) => {
    const token = `${mode}-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 8)}`;

    const payload = {
      token,
      mode,
      createdAt: new Date().toISOString(),
      ...meta,
    };

    window.localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(payload));
    window.sessionStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(payload));

    if (mode === "dev-bypass") {
      window.localStorage.setItem(DEV_BYPASS_TOKEN_KEY, token);
    }

    router.push("/onboarding/identity");
  };

  const handleSubmitLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!loginEmail.trim() || !loginPassword.trim()) {
      setAuthError("Vui lòng nhập đầy đủ email và mật khẩu.");
      return;
    }

    setAuthError(null);
    proceedAfterAuth("login", { email: loginEmail.trim() });
  };

  const handleSubmitRegister = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!registerName.trim() || !registerEmail.trim() || !registerPassword.trim()) {
      setAuthError("Vui lòng điền đủ họ tên, email và mật khẩu.");
      return;
    }

    if (registerPassword.length < 6) {
      setAuthError("Mật khẩu nên có ít nhất 6 ký tự.");
      return;
    }

    if (registerPassword !== registerConfirmPassword) {
      setAuthError("Mật khẩu xác nhận chưa khớp.");
      return;
    }

    setAuthError(null);
    proceedAfterAuth("register", {
      name: registerName.trim(),
      email: registerEmail.trim(),
    });
  };

  if (showIntroLoader) {
    return (
      <main className="h-dvh min-h-dvh w-full overflow-hidden bg-white">
        <div className="mx-auto flex h-full w-full max-w-3xl flex-col items-center justify-center px-6">
          <h2 className="text-center text-3xl font-black tracking-tight text-[#8a4853]">
            DollFit đang mở cổng đăng nhập cho bạn...
          </h2>
          <p className="mt-3 text-sm text-[#9a7a87]">
            Đang khởi tạo phiên truy cập an toàn
          </p>
          <div className="mt-8 h-3 w-full max-w-xl overflow-hidden rounded-full bg-[#f6e7ed]">
            <div
              className="h-full rounded-full bg-[linear-gradient(90deg,#F3B5C8_0%,#C46789_55%,#8A4853_100%)] shadow-[0_8px_18px_-10px_rgba(138,72,83,0.7)] transition-[width] duration-[850ms] ease-out"
              style={{ width: introBarActive ? "100%" : "0%" }}
            />
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="h-dvh min-h-dvh w-full overflow-hidden bg-[#fffdfe]">
      <div className="flex h-full w-full">
        <aside className="relative hidden h-full w-[45%] overflow-hidden lg:block">
          <Image
            src="/1.png"
            alt="DollFit dreamy visual"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(28,16,21,0.1)_0%,rgba(28,16,21,0.28)_100%)]" />

          <Link
            href="/"
            className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/20 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/30"
          >
            <ArrowLeft className="size-4" />
            Quay lại trang chủ
          </Link>
        </aside>

        <section className="relative flex h-full w-full items-center justify-center overflow-hidden bg-white px-6 py-4 lg:w-[55%] lg:px-[clamp(5rem,8vw,7.5rem)] lg:py-4">
          <Link
            href="/"
            className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full border border-[rgba(215,193,195,0.9)] bg-[#fff7fa] px-4 py-2 text-sm font-semibold text-[#7b6671] transition-colors hover:bg-white lg:hidden"
          >
            <ArrowLeft className="size-4" />
            Quay lại
          </Link>

          <div className="w-full max-w-[460px] origin-top [@media(max-height:900px)]:scale-[0.94] [@media(max-height:820px)]:scale-[0.88] [@media(max-height:760px)]:scale-[0.82]">
            <span className="inline-flex rounded-full bg-[#f5d2d9] px-3 py-1 text-xs font-semibold text-[#7a4450]">
              DollFit Phiên 1
            </span>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={authTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <h1 className="mt-3 text-2xl leading-[1.05] font-black text-[#2f1e24] sm:text-3xl">
                  {authTab === "login"
                    ? "Chào mừng trở lại!"
                    : "Bắt đầu tạo tủ đồ"}
                </h1>

                <p className="mt-1.5 text-sm text-[#7b6671]">
                  {authTab === "login"
                    ? "Bạn chưa có tài khoản?"
                    : "Bạn đã có tài khoản?"}{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setAuthTab(authTab === "login" ? "register" : "login");
                      setAuthError(null);
                    }}
                    className="font-semibold text-[#8a4853] underline underline-offset-4"
                  >
                    {authTab === "login" ? "Đăng ký ngay" : "Đăng nhập ngay"}
                  </button>
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-4 inline-flex rounded-full border border-[rgba(215,193,195,0.9)] bg-[#fff7fa] p-1">
              <button
                type="button"
                onClick={() => {
                  setAuthTab("login");
                  setAuthError(null);
                }}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                  authTab === "login"
                    ? "bg-[linear-gradient(135deg,#8A4853_0%,#A6606B_100%)] text-white"
                    : "text-[#6e5d60] hover:bg-white"
                }`}
              >
                Đăng nhập
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthTab("register");
                  setAuthError(null);
                }}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                  authTab === "register"
                    ? "bg-[linear-gradient(135deg,#8A4853_0%,#A6606B_100%)] text-white"
                    : "text-[#6e5d60] hover:bg-white"
                }`}
              >
                Đăng ký
              </button>
            </div>

            {authTab === "login" ? (
              <form onSubmit={handleSubmitLogin} className="mt-4 space-y-3">
                <label className="block">
                  <span className="mb-1 block text-sm font-semibold text-[#5f4e55]">
                    Email
                  </span>
                  <span className="flex items-center gap-2 rounded-xl border border-[#e7d6dc] bg-white px-3 py-2.5 focus-within:border-[#c98398]">
                    <Mail className="size-4 text-[#9d7b89]" />
                    <input
                      type="email"
                      value={loginEmail}
                      onChange={(event) => setLoginEmail(event.target.value)}
                      className="w-full bg-transparent text-sm text-[#3f2d34] outline-none placeholder:text-[#b79aa6]"
                      placeholder="hi@dollfit.com"
                    />
                  </span>
                </label>

                <label className="block">
                  <span className="mb-1 block text-sm font-semibold text-[#5f4e55]">
                    Mật khẩu
                  </span>
                  <span className="flex items-center gap-2 rounded-xl border border-[#e7d6dc] bg-white px-3 py-2.5 focus-within:border-[#c98398]">
                    <Lock className="size-4 text-[#9d7b89]" />
                    <input
                      type={showLoginPassword ? "text" : "password"}
                      value={loginPassword}
                      onChange={(event) => setLoginPassword(event.target.value)}
                      className="w-full bg-transparent text-sm text-[#3f2d34] outline-none placeholder:text-[#b79aa6]"
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword((prev) => !prev)}
                      className="text-[#9d7b89]"
                      aria-label={
                        showLoginPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"
                      }
                    >
                      {showLoginPassword ? (
                        <EyeOff className="size-4" />
                      ) : (
                        <Eye className="size-4" />
                      )}
                    </button>
                  </span>
                </label>

                <div className="text-right">
                  <button
                    type="button"
                    className="text-xs font-medium text-[#8a4853] hover:underline"
                  >
                    Quên mật khẩu?
                  </button>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-[linear-gradient(135deg,#8A4853_0%,#A6606B_100%)] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_18px_30px_-20px_rgba(115,58,75,0.85)] transition-transform hover:scale-[1.01]"
                >
                  Đăng nhập
                </button>
              </form>
            ) : (
              <form onSubmit={handleSubmitRegister} className="mt-4 space-y-3">
                <label className="block">
                  <span className="mb-1 block text-sm font-semibold text-[#5f4e55]">
                    Họ tên
                  </span>
                  <span className="flex items-center gap-2 rounded-xl border border-[#e7d6dc] bg-white px-3 py-2.5 focus-within:border-[#c98398]">
                    <UserRound className="size-4 text-[#9d7b89]" />
                    <input
                      type="text"
                      value={registerName}
                      onChange={(event) => setRegisterName(event.target.value)}
                      className="w-full bg-transparent text-sm text-[#3f2d34] outline-none placeholder:text-[#b79aa6]"
                      placeholder="Nguyễn Văn A"
                    />
                  </span>
                </label>

                <label className="block">
                  <span className="mb-1 block text-sm font-semibold text-[#5f4e55]">
                    Email
                  </span>
                  <span className="flex items-center gap-2 rounded-xl border border-[#e7d6dc] bg-white px-3 py-2.5 focus-within:border-[#c98398]">
                    <Mail className="size-4 text-[#9d7b89]" />
                    <input
                      type="email"
                      value={registerEmail}
                      onChange={(event) => setRegisterEmail(event.target.value)}
                      className="w-full bg-transparent text-sm text-[#3f2d34] outline-none placeholder:text-[#b79aa6]"
                      placeholder="hi@dollfit.com"
                    />
                  </span>
                </label>

                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block text-sm font-semibold text-[#5f4e55]">
                      Mật khẩu
                    </span>
                    <span className="flex items-center gap-2 rounded-xl border border-[#e7d6dc] bg-white px-3 py-2.5 focus-within:border-[#c98398]">
                      <Lock className="size-4 text-[#9d7b89]" />
                      <input
                        type={showRegisterPassword ? "text" : "password"}
                        value={registerPassword}
                        onChange={(event) => setRegisterPassword(event.target.value)}
                        className="w-full bg-transparent text-sm text-[#3f2d34] outline-none placeholder:text-[#b79aa6]"
                        placeholder="Ít nhất 6 ký tự"
                      />
                      <button
                        type="button"
                        onClick={() => setShowRegisterPassword((prev) => !prev)}
                        className="text-[#9d7b89]"
                        aria-label={
                          showRegisterPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"
                        }
                      >
                        {showRegisterPassword ? (
                          <EyeOff className="size-4" />
                        ) : (
                          <Eye className="size-4" />
                        )}
                      </button>
                    </span>
                  </label>

                  <label className="block">
                    <span className="mb-1 block text-sm font-semibold text-[#5f4e55]">
                      Xác nhận
                    </span>
                    <span className="flex items-center gap-2 rounded-xl border border-[#e7d6dc] bg-white px-3 py-2.5 focus-within:border-[#c98398]">
                      <Lock className="size-4 text-[#9d7b89]" />
                      <input
                        type={showRegisterConfirmPassword ? "text" : "password"}
                        value={registerConfirmPassword}
                        onChange={(event) =>
                          setRegisterConfirmPassword(event.target.value)
                        }
                        className="w-full bg-transparent text-sm text-[#3f2d34] outline-none placeholder:text-[#b79aa6]"
                        placeholder="Nhập lại mật khẩu"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowRegisterConfirmPassword((prev) => !prev)
                        }
                        className="text-[#9d7b89]"
                        aria-label={
                          showRegisterConfirmPassword
                            ? "Ẩn mật khẩu xác nhận"
                            : "Hiện mật khẩu xác nhận"
                        }
                      >
                        {showRegisterConfirmPassword ? (
                          <EyeOff className="size-4" />
                        ) : (
                          <Eye className="size-4" />
                        )}
                      </button>
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-[linear-gradient(135deg,#8A4853_0%,#A6606B_100%)] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_18px_30px_-20px_rgba(115,58,75,0.85)] transition-transform hover:scale-[1.01]"
                >
                  Tạo tài khoản
                </button>
              </form>
            )}

            {authError ? (
              <p className="mt-2 text-sm font-medium text-[#b64567]">{authError}</p>
            ) : null}

            <div className="mt-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#b59aa5]">
              <span className="h-px flex-1 bg-[#efe2e7]" />
              — HOẶC —
              <span className="h-px flex-1 bg-[#efe2e7]" />
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => proceedAfterAuth("google")}
                className="rounded-xl border border-[#e7d6dc] bg-white px-2 py-2 text-sm font-semibold text-[#4a3740] transition-colors hover:bg-[#fff8fb]"
              >
                Google
              </button>
              <button
                type="button"
                onClick={() => proceedAfterAuth("facebook")}
                className="rounded-xl border border-[#e7d6dc] bg-white px-2 py-2 text-sm font-semibold text-[#4a3740] transition-colors hover:bg-[#fff8fb]"
              >
                Facebook
              </button>
              <button
                type="button"
                onClick={() => proceedAfterAuth("apple")}
                className="rounded-xl border border-[#e7d6dc] bg-white px-2 py-2 text-sm font-semibold text-[#4a3740] transition-colors hover:bg-[#fff8fb]"
              >
                Apple
              </button>
            </div>

            <button
              type="button"
              onClick={() => proceedAfterAuth("demo")}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#8a4853] underline underline-offset-4"
            >
              Dùng thử nhanh (Không cần tài khoản)
              <ArrowRight className="size-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => proceedAfterAuth("dev-bypass")}
            className="absolute right-5 bottom-5 text-[11px] font-semibold text-[#d1d5db] transition-colors hover:text-[#b7bcc4]"
          >
            [Dev: Bypass]
          </button>
        </section>
      </div>
    </main>
  );
}
