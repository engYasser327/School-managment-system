import React from "react";
import { FaLayerGroup } from "react-icons/fa";
import { FiBarChart2 } from "react-icons/fi";
import { IoIosPersonAdd } from "react-icons/io";
import { Link } from "react-router-dom";

const DashboardHero = () => {
  return (
    <div className="relative w-full max-w-6xl mx-auto mt-10 overflow-hidden rounded-2xl bg-linear-to-r from-slate-900 via-blue-800 to-emerald-600 px-6 md:px-10 py-8">
      {/* Background Circles */}
      <div className="absolute -top-16 -right-16 w-80 h-80 rounded-full border border-white/10"></div>
      <div className="absolute -bottom-20 right-10 w-80 h-80 rounded-full bg-cyan-400/20"></div>

      {/* Content */}
      <div className="relative z-10 w-full lg:max-w-4xl">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-green-300 text-sm">
          <span className="w-2 h-2 rounded-full bg-green-400"></span>
          System Online • 2024–25
        </div>

        <h1 className="mt-5 text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
          Welcome to Al-Falaax School System
        </h1>

        <p className="mt-3 max-w-2xl text-sm md:text-base text-gray-300">
          Manage students, teachers, classes and enrollments easily.
        </p>

        <div className="mt-5 flex flex-wrap gap-3 ">
          <button className="flex items-center gap-2 font-semibold rounded-xl bg-white/20 transition-all duration-300 ease-in-out hover:scale-105 text-white border border-b-gray-100 px-5 py-2.5 text-sm backdrop-blur hover:bg-white/20">
            <IoIosPersonAdd className="text-lg" />

            <Link to="/students">Add Student</Link>
          </button>

          <button className="flex items-center gap-2 font-semibold rounded-xl bg-white/20 transition-all duration-300 ease-in-out hover:scale-105 text-white border border-b-gray-100 px-5 py-2.5 text-sm backdrop-blur hover:bg-white/20">
            <FiBarChart2 className="text-lg" />
            <Link to="/reports">View Reports</Link>
          </button>

          <button className=" flex items-center gap-2  rounded-xl bg-white/20 transition-all duration-300 ease-in-out hover:scale-105 font-semibold text-white border border-b-gray-100 px-5 py-2.5 text-sm backdrop-blur hover:bg-white/20">
            <FaLayerGroup className="text-lg"/>
            <Link to="/classes">Manage Classes</Link>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardHero;
