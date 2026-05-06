import Sidebar from "@/components/layout/Sidebar";
import TopBar from "@/components/layout/TopBar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <Sidebar />
      <TopBar />
      <main style={{ marginLeft: "200px", paddingTop: "56px", minHeight: "100vh" }}>
        <div className="p-5">
          {children}
        </div>
      </main>
    </div>
  );
}
