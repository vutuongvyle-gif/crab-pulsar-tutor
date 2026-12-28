"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2, Lock, User, UserPlus, X } from "lucide-react";
import { useActiveStudentStore } from "@/store/activeStudentStore";
import { useLocale, useT } from "@/lib/i18n";
import type { VerifyStudentPasscodeResponseBody } from "@/types/student";

const YEAR_OPTIONS = [
  { value: "Year 4", labelEn: "Year 4 (VN Lớp 3)", labelVi: "Year 4 (Lớp 3 VN)" },
  { value: "Year 5", labelEn: "Year 5 (VN Lớp 4)", labelVi: "Year 5 (Lớp 4 VN)" },
  { value: "Year 6", labelEn: "Year 6 (VN Lớp 5)", labelVi: "Year 6 (Lớp 5 VN)" },
  { value: "Year 7", labelEn: "Year 7 (VN Lớp 6)", labelVi: "Year 7 (Lớp 6 VN)" },
];

const AVATAR_OPTIONS = ["🧑‍🚀", "👩‍🔬", "🦊", "🚀", "🌟", "🦉"];

/**
 * Student Login & Registration modal:
 * - Sign In tab: enter username + password (no public student list exposed).
 * - Register tab: create a new student account (Name, Username, Year 4–7, Avatar, Password).
 */
export default function StudentLoginModal({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const locale = useLocale();
  const t = useT();
  const setActiveStudent = useActiveStudentStore((s) => s.setActiveStudent);

  const [mode, setMode] = useState<"signin" | "register">("signin");

  // Sign-in state
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Registration state
  const [regName, setRegName] = useState("");
  const [regUsername, setRegUsername] = useState("");
  const [regGrade, setRegGrade] = useState("Year 7");
  const [regAvatar, setRegAvatar] = useState("🧑‍🚀");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirm, setRegConfirm] = useState("");
  const [regParentEmail, setRegParentEmail] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const vi = locale === "vi";

  async function handleSignIn(e: React.FormEvent) {
    e.preventDefault();
    if (!username.trim() || !password) {
      setError(vi ? "Vui lòng nhập tên đăng nhập và mật khẩu." : "Please enter your username and password.");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/student/verify-pin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const data: VerifyStudentPasscodeResponseBody = await res.json();
      if (!res.ok || !data.success || !data.student) {
        setError(data.error ?? (vi ? "Tên đăng nhập hoặc mật khẩu không đúng." : "Incorrect username or password."));
        setPassword("");
        return;
      }
      setActiveStudent({
        id: data.student.id,
        name: data.student.name,
        gradeLevel: data.student.gradeLevel,
        avatar: data.student.avatar,
      });
      router.push("/student");
    } catch {
      setError(vi ? "Không thể đăng nhập. Vui lòng thử lại." : "Unable to sign in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    if (regPassword.length < 4) {
      setError(vi ? "Mật khẩu phải có ít nhất 4 ký tự." : "Password must be at least 4 characters.");
      return;
    }
    if (regPassword !== regConfirm) {
      setError(vi ? "Mật khẩu xác nhận không khớp." : "Passwords do not match.");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/students/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: regName.trim(),
          username: regUsername.trim(),
          gradeLevel: regGrade,
          avatar: regAvatar,
          password: regPassword,
          parentEmail: regParentEmail.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success || !data.student) {
        setError(data.error ?? (vi ? "Không thể tạo tài khoản." : "Could not create account."));
        return;
      }
      setActiveStudent({
        id: data.student.id,
        name: data.student.name,
        gradeLevel: data.student.gradeLevel,
        avatar: data.student.avatar,
      });
      router.push("/student");
    } catch {
      setError(vi ? "Không thể tạo tài khoản. Vui lòng thử lại." : "Could not create account. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6 text-left shadow-2xl">
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-2 text-sm font-semibold text-sky-300">
            {mode === "signin" ? <Lock className="h-4 w-4" /> : <UserPlus className="h-4 w-4" />}
            {mode === "signin"
              ? t("studentLoginTitle")
              : vi
                ? "Đăng Ký Tài Khoản Học Sinh"
                : "Create Student Account"}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("commonClose")}
            className="rounded-full p-1 text-slate-500 hover:bg-slate-800 hover:text-slate-300"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Mode toggle tabs */}
        <div className="mt-4 grid grid-cols-2 gap-1 rounded-xl border border-slate-800 bg-slate-950/60 p-1">
          <button
            type="button"
            onClick={() => {
              setMode("signin");
              setError(null);
            }}
            className={`rounded-lg py-2 text-xs font-semibold transition ${
              mode === "signin" ? "bg-sky-600 text-white" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {vi ? "Đăng nhập" : "Sign In"}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setError(null);
            }}
            className={`rounded-lg py-2 text-xs font-semibold transition ${
              mode === "register" ? "bg-sky-600 text-white" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {vi ? "Đăng ký mới" : "Register"}
          </button>
        </div>

        {mode === "signin" ? (
          <form onSubmit={handleSignIn} className="mt-5 space-y-4">
            <div>
              <label htmlFor="student-username" className="mb-1.5 block text-xs font-semibold text-slate-400">
                {vi ? "Tên đăng nhập" : "Username"}
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  id="student-username"
                  type="text"
                  autoComplete="username"
                  autoFocus
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder={vi ? "Ví dụ: steve" : "e.g. steve"}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950/60 py-2.5 pl-9 pr-3 text-sm text-slate-100 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                />
              </div>
            </div>

            <div>
              <label htmlFor="student-password" className="mb-1.5 block text-xs font-semibold text-slate-400">
                {vi ? "Mật khẩu" : "Password"}
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  id="student-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-slate-700 bg-slate-950/60 py-2.5 pl-9 pr-10 text-sm text-slate-100 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-slate-300"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && <p className="text-xs font-medium text-rose-400">{error}</p>}

            <button
              type="submit"
              disabled={submitting || !username.trim() || !password}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-50"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> {t("studentLoginVerifying")}
                </>
              ) : (
                t("studentLoginSubmit")
              )}
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="mt-4 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="reg-name" className="mb-1 block text-xs font-semibold text-slate-400">
                  {vi ? "Tên học sinh" : "Student Name"}
                </label>
                <input
                  id="reg-name"
                  type="text"
                  required
                  value={regName}
                  onChange={(e) => {
                    const val = e.target.value;
                    setRegName(val);
                    if (!regUsername) {
                      setRegUsername(val.toLowerCase().replace(/[^a-z0-9]+/g, ""));
                    }
                  }}
                  placeholder={vi ? "Ví dụ: Minh" : "e.g. Mia"}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400"
                />
              </div>
              <div>
                <label htmlFor="reg-username" className="mb-1 block text-xs font-semibold text-slate-400">
                  {vi ? "Tên đăng nhập" : "Username"}
                </label>
                <input
                  id="reg-username"
                  type="text"
                  required
                  value={regUsername}
                  onChange={(e) => setRegUsername(e.target.value.toLowerCase().replace(/[^a-z0-9._-]/g, ""))}
                  placeholder="mia"
                  className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400"
                />
              </div>
            </div>

            <div>
              <label htmlFor="reg-grade" className="mb-1 block text-xs font-semibold text-slate-400">
                {vi ? "Khối lớp" : "Year Level"}
              </label>
              <select
                id="reg-grade"
                value={regGrade}
                onChange={(e) => setRegGrade(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-slate-950/80 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400"
              >
                {YEAR_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {vi ? opt.labelVi : opt.labelEn}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="mb-1 block text-xs font-semibold text-slate-400">
                {vi ? "Chọn hình đại diện" : "Choose Avatar"}
              </span>
              <div className="grid grid-cols-6 gap-1.5">
                {AVATAR_OPTIONS.map((av) => (
                  <button
                    key={av}
                    type="button"
                    onClick={() => setRegAvatar(av)}
                    className={`rounded-lg border py-1.5 text-lg transition ${
                      regAvatar === av
                        ? "border-sky-500 bg-sky-500/15"
                        : "border-slate-800 bg-slate-950/40 hover:border-slate-700"
                    }`}
                  >
                    {av}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="reg-password" className="mb-1 block text-xs font-semibold text-slate-400">
                  {vi ? "Mật khẩu" : "Password"}
                </label>
                <input
                  id="reg-password"
                  type="password"
                  required
                  minLength={4}
                  autoComplete="new-password"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  placeholder="••••"
                  className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400"
                />
              </div>
              <div>
                <label htmlFor="reg-confirm" className="mb-1 block text-xs font-semibold text-slate-400">
                  {vi ? "Nhập lại mật khẩu" : "Confirm"}
                </label>
                <input
                  id="reg-confirm"
                  type="password"
                  required
                  minLength={4}
                  autoComplete="new-password"
                  value={regConfirm}
                  onChange={(e) => setRegConfirm(e.target.value)}
                  placeholder="••••"
                  className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400"
                />
              </div>
            </div>

            <div>
              <label htmlFor="reg-email" className="mb-1 block text-xs font-semibold text-slate-400">
                {vi ? "Email phụ huynh (không bắt buộc)" : "Parent Email (optional)"}
              </label>
              <input
                id="reg-email"
                type="email"
                value={regParentEmail}
                onChange={(e) => setRegParentEmail(e.target.value)}
                placeholder="parent@example.com"
                className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400"
              />
            </div>

            {error && <p className="text-xs font-medium text-rose-400">{error}</p>}

            <button
              type="submit"
              disabled={submitting || !regName.trim() || !regUsername.trim() || regPassword.length < 4}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-50"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> {vi ? "Đang tạo tài khoản..." : "Creating account..."}
                </>
              ) : (
                vi ? "Tạo Tài Khoản & Vào Học" : "Create Account & Start"
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
