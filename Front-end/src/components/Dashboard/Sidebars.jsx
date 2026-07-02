import React, { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import {
  FaChalkboardTeacher,
  FaCog,
  FaFileAlt,
  FaHome,
  FaLayerGroup,
  FaSignOutAlt,
  FaUsers,
} from "react-icons/fa";
import { FiBarChart2 } from "react-icons/fi";
import { Link, NavLink, useNavigate } from "react-router-dom";

const Sidebars = () => {
  const [active, setActive] = useState("");

  const navigate = useNavigate();
  const menu = [
    { name: "Dashboard", path: "/Dashboard", icon: <FaHome /> },
    { name: "Students", path: "/students", icon: <FaUsers /> },
    { name: "Teachers", path: "/teachers", icon: <FaChalkboardTeacher /> },
    { name: "Classes", path: "/classes", icon: <FaLayerGroup /> },
    { name: "Enrollments", path: "/enrollments", icon: <FaFileAlt /> },
    { name: "Reports", path: "/reports", icon: <FiBarChart2 /> },
  ];

  return (

    <div className="w-64 h-screen bg-[#0b1f3a] text-white fixed left-0 top-0 flex flex-col">
         {/* <Toaster position="top-right" reverseOrder={false} /> */}
      {/* ===== LOGO ===== */}
      <div className="flex items-center gap-3 p-5 border-b border-white/10">
        <div className="w-11 h-11 bg-blue-700 rounded-lg flex items-center justify-center overflow-hidden shadow-md">
          <img
            src="/images/Logo.png"
            alt="Logo"
            className="w-full h-full object-cover"
          />
        </div>

        <div>
          <h1 className="font-bold text-lg leading-tight">Al-Falaax</h1>
          <p className="text-xs text-gray-300">School System</p>
        </div>
      </div>

      {/* ===== MENU ===== */}
      <div className="flex-1 mt-5 space-y-1 px-3 overflow-y-auto">
        {menu.map((item, i) => (
          <NavLink
            key={i}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-lg transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "hover:text-gray-400 text-gray-300"
              }`
            }
          >
            {item.icon}
            <span className="text-md font-semibold">{item.name}</span>
          </NavLink>
        ))}
      </div>
      <div className="p-4 border-t border-white/10">
        <button onClick={() => {navigate("/Login")
          toast.success("Logged out ")
        }}
          className="flex items-center gap-3 w-full p-3 rounded-lg text-red-300 hover:bg-red-600/20 transition"
        >
          <FaSignOutAlt size={18} />
          <span className="text-sm">Logout</span>
        </button>
      </div>

    </div>
  );
};

export default Sidebars;
