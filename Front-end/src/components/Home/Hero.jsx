import React from "react";

const Hero = () => {
  return (
    <div>
      <section id="hero">
        <div className="relative min-h-screen bg-linear-to-r from-[#0b1b4d] via-[#123a8a] to-[#1e6be3] text-white overflow-hidden">
          {/* Top Badge */}
          <div className="absolute top-6 left-6 lg:left-20">
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 border-gray-50 border rounded-full backdrop-blur-md">
              <span>⭐</span>
              <p className="text-sm">
                Welcome to Al-Falaax School Management System
              </p>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex flex-col lg:flex-row items-center justify-between px-10 lg:px-20 pt-32">
            {/* Left Side */}
            <div className="max-w-xl">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Empowering <br />
                <span className="text-blue-200">Education</span> for Tomorrow
              </h1>

              <p className="mt-6 text-white/80 text-lg">
                Providing quality education and modern digital management for
                students, teachers, and parents — all in one seamless platform.
              </p>

              {/* Buttons */}
              <div className="flex gap-4 mt-8">
                <button className="bg-white text-blue-700 px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition">
                  Get Started Now →
                </button>

                <button className="border border-white px-6 py-3 rounded-full hover:bg-white hover:text-blue-700 transition">
                  Learn More →
                </button>
              </div>
              <div className="flex items-center space-x-6 mt-24 mb-10">
                <div className="text-xl">
                  <h1 className="text-3xl font-bold">1000+</h1>
                  <p className="text-sm text-center text-gray-300">Students</p>
                </div>
                <div>
                  <h1 className="text-3xl font-bold">50+</h1>
                  <p className="text-sm text-center text-gray-300">Teachers</p>
                </div>
                <div>
                  <h1 className="text-3xl font-bold">95%</h1>
                  <p className="text-sm text-center text-gray-300">Success Rate</p>
                </div>
              </div>
            </div>

            {/* Right Side */}
            <div className="relative mt-12 lg:mt-0">
              {/* Classroom Image Card */}
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/20 w-87.5 lg:w-125">
                <img
                  src="/images/image.png"
                  alt="classroom"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating Badge 1 */}
              <div className="absolute top-4 right-4 bg-white text-blue-700 px-4 py-2 rounded-xl shadow-md font-semibold">
                This Year <br />
                <span className="text-lg">95% Pass Rate</span>
              </div>

              {/* Floating Badge 2 */}
              <div className="absolute bottom-4 left-4 bg-white text-blue-700 px-4 py-2 rounded-xl shadow-md flex items-center gap-2">
                🎓 Accredited <br />
                <span className="font-semibold">Top Rated School</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
