import React from "react";
import { services } from "../data/servicesData";
import {
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaTwitter,
} from "react-icons/fa";

const quickLinks = [
  {
    id: 1,
    name: "Home",
    link: "#home",
  },
  {
    id: 2,
    name: "About",
    link: "#about",
  },
  {
    id: 3,
    name: "Services",
    link: "#services",
  },
  {
    id: 4,
    name: "Gallery",
    link: "#gallery",
  },
  {
    id: 5,
    name: "Contact",
    link: "#contact",
  },
];

const Footer = () => {
  return (
    <div>
      <footer className="bg-[#0F172A] text-white pt-20">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {/* Logo */}

            <div>
              <div className="flex items-center gap-3">
                <img
                  src="/images/Logo.png"
                  alt="Logo"
                  className="w-20 h-14"
                />

                <div>
                  <h2 className="text-2xl font-bold">Al-Falaax</h2>

                  <p className="text-gray-400 text-sm">SCHOOL</p>
                </div>
              </div>

              <p className="mt-6 text-gray-400 leading-8">
                Al-Falaax School provides quality education through innovation,
                excellence, and technology.
              </p>

              <div className="flex gap-4 mt-8">
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-600 duration-300"
                >
                  <FaFacebookF />
                </a>

                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-pink-600 duration-300"
                >
                  <FaInstagram />
                </a>

                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-sky-500 duration-300"
                >
                  <FaTwitter />
                </a>

                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-700 duration-300"
                >
                  <FaLinkedinIn />
                </a>
              </div>
            </div>

            {/* Quick Links */}

            {/* <div>
              <h2 className="text-2xl font-bold mb-6">Quick Links</h2>

              <ul className="space-y-4">
                {quickLinks.map((item, index) => (
                  <li key={item.id}>
                    <a
                      href={item.link}
                      className="text-gray-400 hover:text-white transition"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div> */}

            {/* Services */}

            <div>
              <h2 className="text-2xl font-bold mb-6">Services</h2>

              <ul className="space-y-4">
                {services.map((service, index) => (
                  <li
                    key={index}
                    className="text-gray-400 hover:text-white cursor-pointer duration-300"
                  >
                    {service.title}
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}

            <div>
              <h2 className="text-2xl font-bold mb-6">Contact Us</h2>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <FaPhoneAlt className="text-blue-500 mt-1" />

                  <span className="text-gray-400">+252 61 2345678</span>
                </div>

                <div className="flex gap-4">
                  <FaEnvelope className="text-blue-500 mt-1" />

                  <span className="text-gray-400">info@alfalaaxschool.com</span>
                </div>

                <div className="flex gap-4">
                  <FaMapMarkerAlt className="text-blue-500 mt-1" />

                  <span className="text-gray-400">Mogadishu, Somalia</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom */}

          <div className="border-t border-white/10 mt-16 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-center md:text-left">
              © 2026 Al-Falaax School. All Rights Reserved.
            </p>

            <div className="flex gap-6">
              <a
                href="#"
                className="text-gray-400 hover:text-white duration-300"
              >
                Privacy Policy
              </a>

              <a
                href="#"
                className="text-gray-400 hover:text-white duration-300"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
