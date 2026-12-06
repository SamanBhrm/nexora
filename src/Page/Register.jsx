
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { registerUser } from "../Services/authService";
import SEO from "../Components/SEO/SEO.jsx";

const Register = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      await registerUser({
        name,
        email,
        password,
      });

      navigate("/login", {
        state: {
          message: "Account created successfully. Please login.",
        },
      });
    } catch (err) {
      setError(err.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle =
    "w-full rounded-xl border border-zinc-200 bg-zinc-50 py-3.5 pl-11 pr-4 text-sm text-zinc-900 outline-none transition-all placeholder:text-zinc-400 focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:focus:bg-zinc-950";

  return (
    <>
      <SEO
        title="Create Your NEXORA Account"
        description="Create a NEXORA account to enjoy a personalized technology shopping experience and manage your favorite products."
        canonical="/register"
        noIndex={true}
      />

      <main className="flex min-h-[75vh] items-center justify-center bg-zinc-50 px-4 py-10 transition-colors dark:bg-zinc-950 sm:px-6 lg:py-14">

        <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-2xl shadow-zinc-900/5 dark:border-zinc-800 dark:bg-zinc-900 lg:grid-cols-[0.9fr_1.1fr]">

          {/* Left Panel */}
          <div className="relative flex min-h-[230px] flex-col justify-between overflow-hidden bg-zinc-950 p-7 text-white sm:p-10 lg:min-h-[680px]">

            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl" />
            <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" />

            <div className="relative z-10">
              <Link to="/" className="inline-flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500 text-black">
                  <Sparkles size={22} aria-hidden="true" />
                </div>

                <span className="text-2xl font-black tracking-[0.12em]">
                  NEXORA<span className="text-amber-500">.</span>
                </span>
              </Link>
            </div>

            <div className="relative z-10 my-10 lg:my-0">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-xs font-semibold tracking-wider text-amber-400">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                JOIN THE EXPERIENCE
              </span>

              <h2 className="max-w-sm text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
                Your Journey
                <span className="mt-2 block text-amber-400">
                  Starts Here.
                </span>
              </h2>

              <p className="mt-5 max-w-sm text-sm leading-7 text-zinc-400">
                Create your NEXORA account and explore a world
                of modern technology and innovation.
              </p>

              <div className="mt-8 hidden space-y-4 sm:block">
                <div className="flex items-center gap-3 text-sm text-zinc-300">
                  <ShieldCheck className="text-amber-400" size={19} aria-hidden="true" />
                  Your personal shopping space
                </div>

                <div className="flex items-center gap-3 text-sm text-zinc-300">
                  <Sparkles className="text-amber-400" size={19} aria-hidden="true" />
                  Discover something extraordinary
                </div>
              </div>
            </div>

            <p className="relative z-10 hidden text-xs text-zinc-500 lg:block">
              © {new Date().getFullYear()} NEXORA. All rights reserved.
            </p>
          </div>

          {/* Right Panel */}
          <div className="flex items-center justify-center p-6 sm:p-10 lg:p-14">

            <div className="w-full max-w-md">

              <div className="mb-8">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-500">
                  Get Started
                </span>

                <h1 className="mt-3 text-3xl font-black text-zinc-900 dark:text-white sm:text-4xl">
                  Create Account
                </h1>

                <p className="mt-3 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
                  Join NEXORA and discover your next favorite technology.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">

                <div>
                  <label
                    htmlFor="register-name"
                    className="mb-2 block text-sm font-semibold text-zinc-700 dark:text-zinc-300"
                  >
                    Full Name
                  </label>

                  <div className="relative">
                    <UserRound
                      size={19}
                      aria-hidden="true"
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400"
                    />

                    <input
                      id="register-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      autoComplete="name"
                      placeholder="Your full name"
                      className={inputStyle}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="register-email"
                    className="mb-2 block text-sm font-semibold text-zinc-700 dark:text-zinc-300"
                  >
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail
                      size={19}
                      aria-hidden="true"
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400"
                    />

                    <input
                      id="register-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      autoComplete="email"
                      placeholder="example@email.com"
                      className={inputStyle}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="register-password"
                    className="mb-2 block text-sm font-semibold text-zinc-700 dark:text-zinc-300"
                  >
                    Password
                  </label>

                  <div className="relative">
                    <LockKeyhole
                      size={19}
                      aria-hidden="true"
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400"
                    />

                    <input
                      id="register-password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      minLength={8}
                      autoComplete="new-password"
                      placeholder="Create a password (8+ characters)"
                      aria-describedby="password-hint"
                      className={`${inputStyle} pr-12`}
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 transition hover:text-amber-500"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      aria-pressed={showPassword}
                    >
                      {showPassword ? (
                        <EyeOff size={19} aria-hidden="true" />
                      ) : (
                        <Eye size={19} aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  <p
                    id="password-hint"
                    className="mt-2 text-xs text-zinc-400"
                  >
                    Password must contain at least 8 characters.
                  </p>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 dark:border-red-900 dark:bg-red-950/40 dark:text-red-400"
                  >
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-amber-500 py-4 font-bold text-black shadow-lg shadow-amber-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber-400 hover:shadow-amber-500/30 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {loading ? "Creating Account..." : "Create Account"}

                  {!loading && (
                    <ArrowRight
                      size={19}
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-1"
                    />
                  )}
                </button>

              </form>

              <div className="my-8 flex items-center gap-4">
                <div className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
                <span className="text-xs text-zinc-400">ALREADY A MEMBER?</span>
                <div className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
              </div>

              <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-bold text-amber-600 transition hover:text-amber-500 dark:text-amber-400"
                >
                  Sign In
                </Link>
              </p>

              <Link
                to="/"
                className="mt-8 block text-center text-xs text-zinc-400 transition hover:text-amber-500"
              >
                ← Back to Homepage
              </Link>

            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Register;
