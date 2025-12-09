import { Outlet } from "react-router-dom";
import { useState, type JSX } from "react";
import Navbar from "../Components/Header/Navbar";
import Sidebar from "../Components/Header/Sidebar";

const Layout = (): JSX.Element => {
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  const closeSidebar = (): void => {
    setIsSidebarOpen(false);
  };

  const toggleSidebar = (): void => {
    setIsSidebarOpen(prev => !prev);
  };

  return (
    <div>
      <Navbar onToggleSidebar={toggleSidebar} />

      <div className="relative">
        {/* ✅ Overlay */}
        {isSidebarOpen && (
          <div
            onClick={closeSidebar}
            className="fixed inset-0 z-10 bg-black/20 backdrop-blur-sm"
          />
        )}

        <Sidebar
          isOpen={isSidebarOpen}
          onClose={closeSidebar}
        />

        {/* ✅ MAIN CONTENT BLUR */}
        <main
          className={`
            p-6 bg-gray-50 min-h-screen transition-all duration-300
            ${isSidebarOpen ? "blur-sm pointer-events-none" : ""}
          `}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
