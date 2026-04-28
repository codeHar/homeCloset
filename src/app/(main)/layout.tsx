import { Header, MobileNavBar } from "@/components";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-screen flex flex-col relative min-w-[375px]">
      <Header />
      <main className="flex flex-1 overflow-hidden">
        <div className="flex-1 relative flex flex-col overflow-x-auto">
          <div className="h-full flex flex-col min-h-0">
            <div className="flex-1 h-full relative overflow-auto pb-[70px] md:pb-0">
              {children}
            </div>
          </div>

          {/* Mobile Bottom Navbar - Only in main layout */}
          <div className="fixed bottom-0 left-0 right-0 md:hidden z-50">
            <MobileNavBar />
          </div>
        </div>
      </main>
    </div>
  );
}
