import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebars from "../components/Dashboard/Sidebars";
import DashNavs from "../components/Dashboard/DashNavs";

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">

  {/* Mobile overlay */}
  {sidebarOpen && (
    <div
      className="fixed inset-0 bg-black/50 z-40 md:hidden"
      onClick={() => setSidebarOpen(false)}
    />
  )}

  <aside
    className={`
      fixed md:static top-0 left-0 h-full w-64 z-50
      bg-[#0b1f3a] text-white
      transform transition-transform duration-300
      ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
    `}
  >
    <Sidebars closeSidebar={() => setSidebarOpen(false)} />
  </aside>
  <div className="flex flex-col flex-1 w-full min-w-0">

    <DashNavs toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

    {/* Page content */}
    <main className="flex-1 w-full overflow-y-auto p-4 md:p-6">
      <Outlet />
    </main>

  </div>
</div>
  );
};

export default Layout;
