import React from "react";
import { Toaster } from "react-hot-toast";
import { FaBars, FaBell } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import { useAuth } from "../../ApiContext";
import { GoBell } from "react-icons/go";

const DashNavs = ({ toggleSidebar }) => {
  const location = useLocation();
    const { authData } = useAuth();

  const pageTitles = {
    "/": "Dashboard",
    "/students": "Students",
    "/teachers": "Teachers",
    "/classes": "Classes",
    "/subjects": "Subjects",
    "/enrollments": "Enrollments",
    "/reports": "Reports",
  };

  const title = pageTitles[location.pathname] || "Dashboard";
  return (
    <div>
      <Toaster position="top-right" reverseOrder={false} />
      <div
        className="h-16 bg-white shadow flex items-center justify-between px-4 md:px-6 
      fixed left-0 md:left-64 right-0 top-0 z-50"
      >
        {/* Left */}
        <div className="flex items-center gap-3">
          {/* Mobile menu button */}
          <button onClick={toggleSidebar} className="md:hidden text-gray-700">
            <FaBars size={20} />
          </button>

          <h1 className="text-lg md:text-xl font-semibold text-gray-800">
            {title}
          </h1>
        </div>

        {/* Right */}
        <div className="flex items-center gap-2">
          <div className=" border-r border-gray-400 px-3 mx-2">
            <GoBell className="text-2xl cursor-pointer"/>
          </div>
          <div className="w-8 h-8 md:w-9 md:h-9 bg-blue-600 text-white flex items-center justify-center rounded-full font-bold ">
            {authData?.username?.charAt(0).toUpperCase() || "U"}
          </div>

          <div className="text-sm hidden sm:block">
            <p className="font-semibold">{authData?.username || "Guest"}</p>

            <p className="text-gray-500 text-xs">{authData?.email || ""}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashNavs;
