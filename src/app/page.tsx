"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpenCheck, Compass, FlaskConical, GraduationCap, Printer, ShieldCheck } from "lucide-react";
import StudentLoginModal from "@/components/StudentLoginModal";
import { useLocale, useT } from "@/lib/i18n";

export default function LandingPage() {
  const t = useT();
  const locale = useLocale();
  const [loginOpen, setLoginOpen] = useState(false);

  const highlights =
    locale === "vi"
      ? [
          {
            icon: FlaskConical,
            title: "Video chọn lọc & Mô phỏng trực quan",
            body: "Mỗi bài Toán và Khoa học đi kèm video dưới 15 phút cùng phòng thí nghiệm tương tác để hiểu bản chất trước khi làm bài.",
          },
          {
            icon: BookOpenCheck,
            title: "Ngân hàng bài tập & Gia sư AI gợi mở",
            body: "Hệ thống câu hỏi trắc nghiệm phân tầng giúp tự kiểm tra ngay lập tức; gia sư AI chỉ gợi ý tư duy, không giải hộ.",
          },
          {
            icon: Printer,
            title: "Đề kiểm tra A4 song ngữ (Thang điểm 10)",
            body: "Mỗi bài Toán đều có sẵn đề kiểm tra 1 trang A4 chuẩn SGK Việt Nam kèm đáp án riêng cho phụ huynh chấm bài.",
          },
        ]
      : [
          {
            icon: FlaskConical,
            title: "Curated Lessons & Interactive Labs",
            body: "Every Maths and Science lesson pairs concise teaching videos with hands-on simulators that unlock concept checks once explored.",
          },
          {
            icon: BookOpenCheck,
            title: "Graded Practice & Socratic AI Tutor",
            body: "Structured 10-question practice sets build fluency step by step, backed by a guided AI tutor that nudges without giving answers away.",
          },
          {
            icon: Printer,
            title: "Bilingual A4 Printable Exam Papers",
            body: "Every Maths lesson includes a clean one-page A4 Vietnam-curriculum paper on a 10-point scale with a parent-only marking key.",
          },
        ];

  const metrics =
    locale === "vi"
      ? [
          { value: "14", label: "Tuần học có cấu trúc" },
          { value: "119", label: "Bài học tương tác" },
          { value: "6 / 6", label: "Chuyên đề Toán Lớp 6" },
          { value: "EN · VI", label: "Song ngữ NZ & Việt Nam" },
        ]
      : [
          { value: "14", label: "Structured Weeks" },
          { value: "119", label: "Interactive Lessons" },
          { value: "6 / 6", label: "Year 7 Maths Modules" },
          { value: "EN · VI", label: "NZ & Vietnam Dual Track" },
        ];

  return (
    <div className="min-h-screen bg-[#fafafa] text-neutral-950">
      {/* Minimal sticky top navigation */}
      <header className="sticky top-0 z-30 border-b border-neutral-200/80 bg-[#fafafa]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-950 text-white">
              <GraduationCap className="h-4 w-4" />
            </span>
            <span className="text-sm font-semibold tracking-tight text-neutral-950">Crab Pulsar Tutor</span>
          </Link>

          <nav className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/parent-dashboard"
              className="rounded-lg px-3 py-2 text-xs font-medium text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-950 sm:text-sm"
            >
              {t("landingParentPortalTitle")}
            </Link>
            <button
              type="button"
              onClick={() => setLoginOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-950 px-3.5 py-2 text-xs font-medium text-white shadow-xs transition hover:bg-neutral-800 sm:text-sm"
            >
              {t("landingEnterStudentPortal")}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 pb-20 pt-14 sm:px-8 sm:pt-20">
        {/* Editorial Hero */}
        <section className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
            Crab Pulsar Tutor · Auckland, New Zealand
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-neutral-950 sm:text-6xl sm:leading-[1.08]">
            Auckland Mind, Global Edge.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg">
            {t("studentSlogan")}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setLoginOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-neutral-950 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-neutral-800"
            >
              {t("landingEnterStudentPortal")}
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              href="/parent-dashboard"
              className="inline-flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-5 py-3 text-sm font-semibold text-neutral-800 shadow-2xs transition hover:border-neutral-300 hover:bg-neutral-50"
            >
              <ShieldCheck className="h-4 w-4 text-neutral-500" />
              {t("landingEnterDashboard")}
            </Link>
          </div>
        </section>

        {/* Clean Metrics Strip */}
        <section className="mt-12 grid grid-cols-2 gap-3 sm:mt-14 sm:grid-cols-4">
          {metrics.map((m) => (
            <div key={m.label} className="surface-card rounded-2xl px-4 py-4">
              <p className="text-2xl font-semibold tracking-tight text-neutral-950">{m.value}</p>
              <p className="mt-1 text-xs font-medium text-neutral-500">{m.label}</p>
            </div>
          ))}
        </section>

        {/* Primary Portal Access Cards */}
        <section className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          <button
            type="button"
            onClick={() => setLoginOpen(true)}
            className="surface-card surface-card-hover group flex h-full flex-col items-start rounded-2xl p-6 text-left sm:p-7"
          >
            <div className="flex w-full items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 text-xl">
                🧑‍🚀
              </span>
              <span className="rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-[11px] font-medium text-neutral-600">
                Years 4–7
              </span>
            </div>
            <h2 className="mt-5 text-lg font-semibold tracking-tight text-neutral-950">
              {t("landingStudentAccessTitle")}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
              {t("landingStudentAccessSubtitle")}
            </p>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-neutral-950">
              {t("landingEnterStudentPortal")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </button>

          <Link
            href="/parent-dashboard"
            className="surface-card surface-card-hover group flex h-full flex-col items-start rounded-2xl p-6 text-left sm:p-7"
          >
            <div className="flex w-full items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-700">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <span className="rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-[11px] font-medium text-neutral-600">
                {t("landingPinRequired")}
              </span>
            </div>
            <h2 className="mt-5 text-lg font-semibold tracking-tight text-neutral-950">
              {t("landingParentPortalTitle")}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
              {t("landingParentPortalSubtitle")}
            </p>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-neutral-950">
              {t("landingEnterDashboard")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </section>

        {/* How Learning Works — 3-Column Clean Strip */}
        <section className="mt-14">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-neutral-500">
              {locale === "vi" ? "Phương pháp học tập" : "How the platform works"}
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="surface-card rounded-2xl p-5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-neutral-700">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="mt-4 text-sm font-semibold tracking-tight text-neutral-950">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">{item.body}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Origin Story */}
        <section className="mt-10 surface-card rounded-2xl p-6 sm:p-7">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">
            <Compass className="h-4 w-4 text-neutral-700" />
            {t("landingOriginStory")}
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-neutral-700 sm:text-base">
            {t("landingOriginStoryBody")}
          </p>
        </section>

        {/* Minimal Footer */}
        <footer className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200/80 pt-6 text-xs text-neutral-500">
          <p>Crab Pulsar Tutor — LocVy Project (Auckland, 2026)</p>
          <p>Built by Serena Le · NZ Curriculum &amp; Vietnam SGK</p>
        </footer>
      </main>

      {loginOpen && <StudentLoginModal onClose={() => setLoginOpen(false)} />}
    </div>
  );
}
