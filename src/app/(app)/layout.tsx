import Sidebar from "@/components/Sidebar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-screen max-w-6xl flex-col sm:flex-row">
      <Sidebar />
      <main className="min-w-0 flex-1 px-4 py-4 sm:px-8 sm:py-6">{children}</main>
    </div>
  );
}
