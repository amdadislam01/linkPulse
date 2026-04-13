
import Navbar from "@/components/Navbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#0d001a] relative overflow-hidden pb-24 lg:pb-0">
      {/* glowy background accents */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-mauve-magic/10 blur-[120px] rounded-full animate-float" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-velvet/10 blur-[120px] rounded-full animate-float" style={{ animationDelay: "-5s" }} />
      </div>

      <Navbar />
      
      <div className="relative z-10 lg:pt-0 pt-20">
        <main className="p-4 sm:p-8 lg:p-14">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
