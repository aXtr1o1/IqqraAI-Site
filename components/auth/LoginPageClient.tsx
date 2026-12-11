"use client";

import { useState, useCallback, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Captcha } from "@/components/auth/captcha";

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || process.env.NEXT_PUBLIC_API_BASE_URL || "";
const CAPTCHA_VERIFY_URL = "https://pocservice.smartfm.cloud/FPX3S3";

export function LoginPageClient() {
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signin");

  /*
  useEffect(() => {
    try {
      const token = localStorage.getItem("iqqra_auth_token");
      if (token) {
        router.push("/upload");
      }
    } catch {
      // ignore localStorage errors
    }
  }, [router]);
  */

  // Sign In States
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [captchaText, setCaptchaText] = useState("");
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [captchaReady, setCaptchaReady] = useState(false);
  const [captchaRefreshToken, setCaptchaRefreshToken] = useState(0);

  // Sign Up States
  const [signupUsername, setSignupUsername] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);

  // UI feedback states
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "info" | "success" | "warning";
    text: string;
  } | null>(null);

  const handleCaptchaChange = useCallback(
    (answer: string, text: string, ready: boolean) => {
      setCaptchaAnswer(answer);
      setCaptchaText(text);
      setCaptchaReady(ready);
    },
    [],
  );

  const handleFillDemo = () => {
    setUsername("admin");
    setPassword("DemoSecurePass2026!");
    setStatusMessage({
      type: "info",
      text: "Pre-filled default username ('admin') into sign-in fields.",
    });
  };

  const handleSignIn = async (e: FormEvent) => {
    e.preventDefault();

    if (!username.trim() || !password) {
      setStatusMessage({
        type: "warning",
        text: "Please provide both your username and password.",
      });
      return;
    }

    if (!captchaAnswer.trim()) {
      setStatusMessage({ type: "warning", text: "Enter the CAPTCHA shown above." });
      return;
    }
    /* Temporarily hashed out until CAPTCHA_VERIFY_URL (FPX3S3) is live:
    if (!captchaReady || !captchaText) {
      setStatusMessage({
        type: "warning",
        text: "CAPTCHA verification is unavailable: the challenge response did not provide the required txt value.",
      });
      return;
    }
    */

    setIsLoading(true);
    setStatusMessage(null);

    try {
      /* Temporarily hashed out until CAPTCHA_VERIFY_URL (FPX3S3) is live:
      const captchaResponse = await fetch(CAPTCHA_VERIFY_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          txt: captchaText,
        },
        body: JSON.stringify({ data: { p1: captchaAnswer.trim() } }),
      });
      const captchaResult: unknown = await captchaResponse.json().catch(() => null);
      if (!captchaResponse.ok) {
        const detail =
          captchaResult &&
          typeof captchaResult === "object" &&
          "detail" in captchaResult &&
          typeof captchaResult.detail === "string"
            ? captchaResult.detail
            : `CAPTCHA verification endpoint returned HTTP ${captchaResponse.status}.`;
        throw new Error(detail);
      }
      if (
        !captchaResult ||
        typeof captchaResult !== "object" ||
        !("success" in captchaResult) ||
        captchaResult.success !== true
      ) {
        setStatusMessage({
          type: "warning",
          text: "CAPTCHA answer was not confirmed as correct. Please try again.",
        });
        setCaptchaRefreshToken((value) => value + 1);
        return;
      }
      */

      const res = await fetch(`${BACKEND_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: username.trim(),
          password: password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.detail || "Authentication failed.");
      }

      // Store authenticated session
      if (data.token) {
        try {
          localStorage.setItem("iqqra_auth_token", data.token);
          if (data.user) {
            localStorage.setItem("iqqra_auth_user", JSON.stringify(data.user));
            const org = (data.user.organization || "").trim();
            const uidStr = String(data.user.id || "");
            const uName = (data.user.username || data.user.name || username).trim();

            if (!org) {
              throw new Error("User record has no organization assigned. Please contact administrator.");
            }

            localStorage.setItem("clientName", org);
            localStorage.setItem("loggedInUser", org);
            localStorage.setItem("userName", uName);
            if (uidStr) {
              localStorage.setItem("userId", uidStr);
            }
          }
        } catch (err: any) {
          setStatusMessage({
            type: "warning",
            text: err?.message || "Failed to process login session.",
          });
          setIsLoading(false);
          return;
        }
      }

      setStatusMessage({
        type: "success",
        text: `Welcome back, ${data.user?.username || data.user?.name || username}! Redirecting to Sources...`,
      });

      // Navigate to upload sources page
      router.push("/upload");
      setTimeout(() => {
        window.location.href = "/upload";
      }, 400);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Unable to verify CAPTCHA.";
      setStatusMessage({ type: "warning", text: msg });
      if (msg.includes("CAPTCHA") || msg.includes("404")) {
        setCaptchaRefreshToken((value) => value + 1);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUp = async (e: FormEvent) => {
    e.preventDefault();

    if (!signupUsername.trim() || !signupPassword) {
      setStatusMessage({
        type: "warning",
        text: "Please provide both a username and password.",
      });
      return;
    }

    if (!organization.trim()) {
      setStatusMessage({
        type: "warning",
        text: "Please provide your organization name.",
      });
      return;
    }

    if (signupPassword !== confirmPassword) {
      setStatusMessage({
        type: "warning",
        text: "Passwords do not match. Please re-enter your password.",
      });
      return;
    }

    if (signupPassword.length < 6) {
      setStatusMessage({
        type: "warning",
        text: "Password must be at least 6 characters in length.",
      });
      return;
    }

    setIsLoading(true);
    setStatusMessage(null);

    try {
      const res = await fetch(`${BACKEND_URL}/api/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: signupUsername.trim(),
          email: signupEmail.trim() || undefined,
          password: signupPassword,
          organization: organization.trim(),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.detail || "Registration failed.");
      }

      // Pre-fill Sign In form with the created username and password
      const createdUsername = data.user?.username || data.user?.name || signupUsername.trim();
      setUsername(createdUsername);
      setPassword(signupPassword);

      // Clear sign-up form
      setSignupUsername("");
      setSignupEmail("");
      setOrganization("");
      setSignupPassword("");
      setConfirmPassword("");

      // Switch to sign-in view
      setMode("signin");
      setStatusMessage({
        type: "success",
        text: `Account created for ${createdUsername}! Your username and password have been auto-filled. Click 'Sign In' to enter.`,
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to register account with backend.";
      setStatusMessage({
        type: "warning",
        text: msg,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-obsidian text-text-primary flex flex-col justify-between overflow-x-hidden">
      {/* Ambient background glow effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gold/10 blur-[130px] rounded-full"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-10 w-[500px] h-[350px] bg-gold-dark/5 blur-[120px] rounded-full"
      />

      {/* Top Header Bar */}
      <header className="relative z-10 w-full border-b border-border/60 bg-carbon/60 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 group transition-opacity hover:opacity-90"
        >
          <span className="gold-text text-xl font-bold tracking-tight">IQQRA</span>
          <span className="text-text-primary text-xl font-light">AI</span>
          <span className="hidden sm:inline-block h-3 w-px bg-border ml-2 mr-2" />
          <span className="hidden sm:inline-block font-mono text-[11px] text-text-muted uppercase tracking-widest">
            Facility Intelligence
          </span>
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-text-secondary hover:text-gold transition-colors py-1.5 px-3 rounded-md hover:bg-surface"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back to Overview
        </Link>
      </header>

      {/* Main Container */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
        <div className="w-full max-w-md">
          {/* Glass Card */}
          <div className="relative rounded-2xl border border-border-gold bg-surface/70 p-6 sm:p-8 backdrop-blur-xl shadow-2xl shadow-black/60 gold-glow">
            {/* Header info */}
            <div className="text-center mb-6">
              <h1 className="text-2xl font-bold tracking-tight text-text-primary">
                {mode === "signin" ? "Enterprise Sign In" : "Create Operator Account"}
              </h1>
            </div>

            {/* Mode Switch (Swipe / Tab Pill) */}
            <div className="relative mb-6 flex rounded-xl bg-carbon/90 p-1 border border-border">
              <button
                type="button"
                onClick={() => {
                  setMode("signin");
                  setStatusMessage(null);
                }}
                className={`relative z-10 flex-1 py-2 text-xs font-mono uppercase tracking-wider rounded-lg transition-all duration-300 ${
                  mode === "signin"
                    ? "gold-gradient-bg text-obsidian font-semibold shadow-[0_0_15px_rgba(212,175,55,0.25)]"
                    : "text-text-muted hover:text-text-primary"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("signup");
                  setStatusMessage(null);
                }}
                className={`relative z-10 flex-1 py-2 text-xs font-mono uppercase tracking-wider rounded-lg transition-all duration-300 ${
                  mode === "signup"
                    ? "gold-gradient-bg text-obsidian font-semibold shadow-[0_0_15px_rgba(212,175,55,0.25)]"
                    : "text-text-muted hover:text-text-primary"
                }`}
              >
                Create Account
              </button>
            </div>

            {/* SIGN IN FORM */}
            {mode === "signin" ? (
              <form onSubmit={handleSignIn} className="space-y-4">
                {/* Username */}
                <div>
                  <label
                    htmlFor="username"
                    className="block font-mono text-[11px] uppercase tracking-wider text-text-secondary mb-1.5"
                  >
                    Username
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-muted">
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                      >
                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    </span>
                    <input
                      id="username"
                      name="username"
                      type="text"
                      autoComplete="username"
                      required
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="e.g. username"
                      className="w-full rounded-lg border border-border bg-carbon/90 py-2.5 pl-10 pr-3 text-sm text-text-primary placeholder:text-text-faint focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/40 transition-colors"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="password"
                      className="block font-mono text-[11px] uppercase tracking-wider text-text-secondary"
                    >
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setStatusMessage({
                          type: "info",
                          text: "Password recovery requests are routed through your SmartFM tenant admin.",
                        });
                      }}
                      className="text-[11px] text-text-muted hover:text-gold transition-colors"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-muted">
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                      >
                        <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                      </svg>
                    </span>
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full rounded-lg border border-border bg-carbon/90 py-2.5 pl-10 pr-10 text-sm text-text-primary placeholder:text-text-faint focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/40 transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-text-muted hover:text-text-primary"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? (
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.75"
                        >
                          <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                          <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                          <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                          <line x1="2" x2="22" y1="2" y2="22" />
                        </svg>
                      ) : (
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.75"
                        >
                          <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>

                {/* Remember checkbox & Demo chip */}
                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="h-3.5 w-3.5 rounded border-border bg-carbon text-gold focus:ring-gold/30 accent-[#D4AF37]"
                    />
                    <span className="text-xs text-text-muted">Remember workstation</span>
                  </label>

                  <button
                    type="button"
                    onClick={handleFillDemo}
                    className="font-mono text-[11px] text-gold/80 hover:text-gold transition-colors hover:underline"
                  >
                    Auto-fill demo
                  </button>
                </div>

                <Captcha
                  refreshToken={captchaRefreshToken}
                  onChange={handleCaptchaChange}
                />

                {/* Status feedback */}
                {statusMessage && (
                  <div
                    className={`p-3 rounded-lg border text-xs leading-relaxed transition-all ${
                      statusMessage.type === "success"
                        ? "bg-green/10 border-green/20 text-green"
                        : statusMessage.type === "warning"
                        ? "bg-amber/10 border-amber/20 text-amber"
                        : "bg-surface border-border text-text-secondary"
                    }`}
                  >
                    {statusMessage.text}
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full mt-2 flex items-center justify-center gap-2 rounded-lg py-3 px-4 font-semibold text-obsidian gold-gradient-bg hover:shadow-[0_0_25px_rgba(212,175,55,0.35)] active:scale-[0.99] transition-all duration-300 disabled:opacity-60 cursor-pointer"
                >
                  {isLoading ? (
                    <>
                      <svg
                        className="animate-spin h-4 w-4 text-obsidian"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      <span>Authenticating...</span>
                    </>
                  ) : (
                    <span>Sign In</span>
                  )}
                </button>
              </form>
            ) : (
              <form onSubmit={handleSignUp} className="space-y-3.5">
                {/* Username */}
                <div>
                  <label
                    htmlFor="signupUsername"
                    className="block font-mono text-[11px] uppercase tracking-wider text-text-secondary mb-1"
                  >
                    Username
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-muted">
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                      >
                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    </span>
                    <input
                      id="signupUsername"
                      name="signupUsername"
                      type="text"
                      required
                      value={signupUsername}
                      onChange={(e) => setSignupUsername(e.target.value)}
                      placeholder="e.g. username"
                      className="w-full rounded-lg border border-border bg-carbon/90 py-2.5 pl-10 pr-3 text-sm text-text-primary placeholder:text-text-faint focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/40 transition-colors"
                    />
                  </div>
                </div>

                {/* Optional Email */}
                <div>
                  <label
                    htmlFor="signupEmail"
                    className="block font-mono text-[11px] uppercase tracking-wider text-text-secondary mb-1"
                  >
                    Email <span className="text-text-muted lowercase font-normal">(optional)</span>
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-muted">
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                      >
                        <rect width="20" height="16" x="2" y="4" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    </span>
                    <input
                      id="signupEmail"
                      name="signupEmail"
                      type="email"
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                      placeholder="e.g. name@gmail.com"
                      className="w-full rounded-lg border border-border bg-carbon/90 py-2.5 pl-10 pr-3 text-sm text-text-primary placeholder:text-text-faint focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/40 transition-colors"
                    />
                  </div>
                </div>

                {/* Facility / Org */}
                <div>
                  <label
                    htmlFor="organization"
                    className="block font-mono text-[11px] uppercase tracking-wider text-text-secondary mb-1"
                  >
                    Organization
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-muted">
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                      >
                        <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
                        <path d="M9 22v-4h6v4" />
                        <path d="M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01" />
                      </svg>
                    </span>
                    <input
                      id="organization"
                      name="organization"
                      type="text"
                      required
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="e.g. Acme Corporation"
                      className="w-full rounded-lg border border-border bg-carbon/90 py-2.5 pl-10 pr-3 text-sm text-text-primary placeholder:text-text-faint focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/40 transition-colors"
                    />
                  </div>
                </div>

                {/* Password Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="signupPassword"
                      className="block font-mono text-[11px] uppercase tracking-wider text-text-secondary mb-1"
                    >
                      Password
                    </label>
                    <div className="relative">
                      <input
                        id="signupPassword"
                        name="signupPassword"
                        type={showSignupPassword ? "text" : "password"}
                        required
                        value={signupPassword}
                        onChange={(e) => setSignupPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full rounded-lg border border-border bg-carbon/90 py-2 px-3 text-sm text-text-primary placeholder:text-text-faint focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/40 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="confirmPassword"
                      className="block font-mono text-[11px] uppercase tracking-wider text-text-secondary mb-1"
                    >
                      Confirm
                    </label>
                    <div className="relative">
                      <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type={showSignupPassword ? "text" : "password"}
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full rounded-lg border border-border bg-carbon/90 py-2 px-3 text-sm text-text-primary placeholder:text-text-faint focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/40 transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-text-muted">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                      className="h-3.5 w-3.5 rounded border-border bg-carbon text-gold focus:ring-gold/30 accent-[#D4AF37]"
                    />
                    <span>Agree to operational policy</span>
                  </label>

                  <button
                    type="button"
                    onClick={() => setShowSignupPassword(!showSignupPassword)}
                    className="font-mono text-[10px] text-text-muted hover:text-text-primary"
                  >
                    {showSignupPassword ? "Hide password" : "Show password"}
                  </button>
                </div>

                {/* Status feedback */}
                {statusMessage && (
                  <div
                    className={`p-3 rounded-lg border text-xs leading-relaxed transition-all ${
                      statusMessage.type === "success"
                        ? "bg-green/10 border-green/20 text-green"
                        : statusMessage.type === "warning"
                        ? "bg-amber/10 border-amber/20 text-amber"
                        : "bg-surface border-border text-text-secondary"
                    }`}
                  >
                    {statusMessage.text}
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full mt-2 flex items-center justify-center gap-2 rounded-lg py-3 px-4 font-semibold text-obsidian gold-gradient-bg hover:shadow-[0_0_25px_rgba(212,175,55,0.35)] active:scale-[0.99] transition-all duration-300 disabled:opacity-60 cursor-pointer"
                >
                  {isLoading ? (
                    <>
                      <svg
                        className="animate-spin h-4 w-4 text-obsidian"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      <span>Creating Account in DB...</span>
                    </>
                  ) : (
                    <span>Create Account</span>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      {/* Subtle Footer */}
      <footer className="relative z-10 w-full border-t border-border/40 py-4 px-6 text-center text-xs text-text-muted">
        © 2026 IQQRA AI. Powered by SmartFM & Nanosoft. All rights reserved.
      </footer>
    </div>
  );
}
