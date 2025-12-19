import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import RightPanel from "./RightPanel";
import BottomNav from "./BottomNav";
import MobileHeader from "./MobileHeader";

const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen transition-colors duration-200">
      {/* Mobile Header */}
      <MobileHeader />

      <div className="flex w-full mx-auto max-w-[1300px] flex-1 justify-center">
        {/* Sidebar (Desktop) - Sticky & Full Height */}
        <header className="hidden md:flex flex-col md:w-[80px] lg:w-[280px] h-screen sticky top-0 border-r border-gray-100 dark:border-gray-800 z-30 shrink-0">
          <Sidebar />
        </header>

        {/* Main Feed Area - Clean content stream */}
        <main className="flex-1 w-full max-w-[600px] min-h-screen pb-20 md:pb-0 border-r border-gray-100 dark:border-gray-800">
          <Outlet />
        </main>

        {/* Right Panel (Desktop) - Sticky & Full Height */}
        <aside className="hidden xl:block w-[350px] h-screen sticky top-0 shrink-0 pl-8 py-4 z-20">
          <RightPanel />
        </aside>
      </div>

      {/* Bottom Nav (Mobile) */}
      <BottomNav />
    </div>
  );
};

export default Layout;
