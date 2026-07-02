import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const LeftPanel = () => {
    const [counts, setCounts] = useState({
    students: 0,
    teachers: 0,
    classes: 0,
    enrollments: 0,
  });
  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const [students, teachers, classes, enrollments] =
          await Promise.all([
            axios.get("https://localhost:7224/api/Student"),
            axios.get("https://localhost:7224/api/Teacher"),
            axios.get("https://localhost:7224/api/class"),
            axios.get("https://localhost:7224/api/Enrollmen"),
          ]);

        setCounts({
          students: students.data.length,
          teachers: teachers.data.length,
          classes: classes.data.length,
          enrollments: enrollments.data.length,
        });
      } catch (error) {
        console.error(error);
      }
    };

    fetchCounts();
  }, []);
  const stats = [
    {
      number: counts.students,
      title: "Students",
    },
    {
      number: counts.teachers,
      title: "Teachers",
    },
    {
      number: counts.classes,
      title: "Classes",
    },
    {
      number: counts.enrollments,
      title: "Enrollments",
    },
  ];
  return (
    <div>
      <div className="relative h-150 overflow-hidden bg-linear-to-br from-[#0D2343] via-[#1B3E85] to-[#2456F4] text-white flex flex-col justify-between p-8">
        {/* Background Circles */}
        <div className="absolute w-150 h-100 border border-white/10 rounded-full -top-52 -right-32"></div>

        <div className="absolute w-70 h-70 bg-white/5 rounded-full bottom-20 right-24"></div>

        <div className="absolute w-87.5 h-87.5 border border-white/10 rounded-full -bottom-20 -left-40"></div>

        {/* Logo */}
        <div className="relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl bg-white/20 flex items-center justify-center text-3xl">
              🏫
            </div>

            <div className="flex justify-between items-center w-full">
              <div>
                <h1 className="text-3xl font-bold">Al-Falaax School</h1>
                <p className="text-gray-300">Management System v1.0</p>
              </div>
              <Link to="/" className="">
                Back to Home
              </Link>
            </div>
          </div>
        </div>

        {/* Hero */}
        <div className="relative z-10">
          <p className="uppercase tracking-[5px] text-blue-300 font-semibold mb-4">
            Welcome Back
          </p>

          <h2 className="text-4xl font-bold leading-tight">
            Empowering
            <br />
            Education Through
            <br />
            <span className="text-blue-300">Smart Management</span>
          </h2>

          <p className="mt-6 text-gray-300 text-lg leading-7 max-w-lg">
            A unified platform for managing students, teachers, classes,
            subjects, and enrollments at Al-Falaax School.
          </p>
        </div>

        {/* Stats */}
        <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 py-3 gap-4">
          {stats.map((item) => (
            <div
              key={item.title}
              className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl px-3 py-2 text-center"
            >
              <h3 className="text-3xl font-bold">{item.number}</h3>
              <p className="mt-2 text-gray-300">{item.title}</p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <p className="relative z-10 text-gray-300 text-sm">
          © 2025 Al-Falaax School • Mogadishu, Somalia
        </p>
      </div>
    </div>
  );
};

export default LeftPanel;
