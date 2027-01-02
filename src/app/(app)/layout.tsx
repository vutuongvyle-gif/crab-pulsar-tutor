import Sidebar from "@/components/Sidebar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* Dark mode backdrop: Crab Pulsar / Nebula matching the Landing Page */}
      <div className="print:hidden pointer-events-none fixed inset-0 hidden dark:block">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: "url('/images/crab-nebula-bg.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/80 to-slate-950/95" />
        <div className="absolute -top-32 left-1/2 h-[26rem] w-[26rem] -translate-x-1/2 rounded-full bg-sky-500/15 blur-3xl" />
      </div>

      {/* Light mode backdrop: Luminous Sun in Space */}
      <div className="print:hidden pointer-events-none fixed inset-0 block dark:hidden">
        <div
          className="absolute inset-0 bg-cover bg-right-top opacity-80"
          style={{ backgroundImage: "url('/images/sun-space-bg.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/35 via-white/45 to-slate-50/80" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col sm:flex-row">
        <Sidebar />
        <main className="min-w-0 flex-1 px-4 py-4 sm:px-8 sm:py-6">{children}</main>
      </div>
    </div>
  );
}
