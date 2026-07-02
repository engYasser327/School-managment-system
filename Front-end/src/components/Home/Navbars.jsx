import React, { useState } from "react";
import { GoChevronRight } from "react-icons/go";
import { HiMenu, HiX } from "react-icons/hi";
import { Link } from "react-router-dom";

const Navbars = () => {
    const [isOpen ,setIsOpen] = useState(false)
  return (
  <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img
              src="/images/Logo.png"
              alt="Al-Falaax School"
              className="w-18 h-14 object-contain"
            />

            <div>
              <h2 className="text-xl font-bold text-blue-800">
                Al-Falaax
              </h2>
              <p className="text-xs tracking-[4px] text-blue-400 font-semibold">
                SCHOOL
              </p>
            </div>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-10">
            <a
              href="#hero"
              className="font-medium text-gray-700 hover:text-blue-600 transition"
            >
              Home
            </a>

            <a
              href="#about"
              className="font-medium text-gray-700 hover:text-blue-600 transition"
            >
              About Us
            </a>

            <a
              href="#services"
              className="font-medium text-gray-700 hover:text-blue-600 transition"
            >
              Services
            </a>

            <a
              href="#contact"
              className="font-medium text-gray-700 hover:text-blue-600 transition"
            >
              Contact
            </a>
          </nav>

          {/* Login Button */}
          <Link
            to="/login"
            className="hidden md:flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition duration-300"
          >
            Login
            <GoChevronRight size={20} />
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-3xl text-blue-700"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <HiX /> : <HiMenu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-5 border-t">
            <nav className="flex flex-col gap-5">
              <a href="#hero" className="font-medium text-gray-700">
                Home
              </a>

              <a href="#about" className="font-medium text-gray-700">
                About Us
              </a>

              <a href="#services" className="font-medium text-gray-700">
                Services
              </a>

              <a href="#contact" className="font-medium text-gray-700">
                Contact
              </a>

              <a
                href="/login"
                className="flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-full mt-2"
              >
                Login
                <GoChevronRight />
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbars;
