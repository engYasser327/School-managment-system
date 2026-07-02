import axios from "axios";
import React, { useEffect, useState } from "react";
import { DiMysql } from "react-icons/di";
import {
  FaUsers,
  FaUserCheck,
  FaChalkboardTeacher,
  FaDownload,
  FaDatabase,
  FaReact,
  FaReacteurope,
} from "react-icons/fa";
import { SiDotnet, SiTailwindcss } from "react-icons/si";

const ReportsPage = () => {
  const [counts, setCounts] = useState({
    students: 0,
    teachers: 0,
    classes: 0,
    enrollments: 0,
  });
  const [studentsData, setStudentsData] = useState([]);
  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const [students, teachers, classes, enrollments] = await Promise.all([
          axios.get("https://localhost:7224/api/Student"),
          axios.get("https://localhost:7224/api/Teacher"),
          axios.get("https://localhost:7224/api/class"),
          axios.get("https://localhost:7224/api/Enrollmen"),
        ]);

        setStudentsData(students.data);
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

  const activeStudents = studentsData.filter(
    (s) => s.statuses === "Active",
  ).length;

  const activePercentage =
    studentsData.length > 0
      ? ((activeStudents / studentsData.length) * 100).toFixed(1)
      : 0;

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 mt-10">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Reports & Analytics
          </h1>
          <p className="text-gray-500">
            Comprehensive overview for Academic System
          </p>
        </div>

        {/* <div className="flex gap-3">
          <button className="px-4 py-2 rounded-full border bg-white text-gray-700">
            AY 2023-24
          </button>
          <button className="px-4 py-2 rounded-full bg-blue-600 text-white font-medium">
            AY 2024-25
          </button>
          <button className="px-4 py-2 rounded-full bg-white border flex items-center gap-2">
            <FaDownload /> Export
          </button>
        </div> */}
      </div>

      {/* STATS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white rounded-2xl p-5 shadow">
          <div className="flex items-center justify-between">
            <FaUsers className="text-blue-600 text-3xl" />
            <span className="text-green-600 text-sm">+12 this term</span>
          </div>
          <h2 className="text-3xl font-bold mt-3">{counts.students}</h2>
          <p className="text-gray-500 uppercase text-sm">Total Students</p>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow">
          <div className="flex items-center justify-between">
            <FaUserCheck className="text-green-600 text-3xl" />
            <span className="text-green-600 text-sm">{activeStudents} active</span>
          </div>
          <h2 className="text-3xl font-bold mt-3">{activePercentage} %</h2>
          <p className="text-gray-500 uppercase text-sm">Active Rate</p>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow">
          <div className="flex items-center justify-between">
            <FaChalkboardTeacher className="text-sky-600 text-3xl" />
          </div>
          <h2 className="text-3xl font-bold mt-3">{counts.teachers}</h2>
          <p className="text-gray-500 uppercase text-sm">Teaching Staff</p>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow">
          <div className="flex items-center justify-between">
            <FaDatabase className="text-orange-500 text-3xl" />
            <span className="text-green-600 text-sm">All time</span>
          </div>
          <h2 className="text-3xl font-bold mt-3">{counts.enrollments}</h2>
          <p className="text-gray-500 uppercase text-sm">Enrollments</p>
        </div>
      </div>

      {/* CHART PLACEHOLDER */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-8">
        <div className="bg-white rounded-2xl shadow p-5">
          <h2 className="font-bold text-gray-800 mb-4">
            Monthly Enrollment Trend
          </h2>

          <div className="h-64 flex items-center justify-center text-gray-400">
            📈 Chart (use Chart.js here)
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow p-5">
          <h2 className="font-bold text-gray-800 mb-4">
            Subject Performance (%)
          </h2>

          <div className="h-64 flex items-center justify-center text-gray-400">
            📊 Bar Chart (React Chart / ApexCharts)
          </div>
        </div>
      </div>

      {/* TECH STACK SECTION */}
      <div className="mt-8 bg-white rounded-2xl shadow p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Technologies Used
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
            <FaReacteurope className="text-blue-500 text-2xl" />
            <span>React</span>
          </div>

          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
            <SiDotnet className="text-purple-600 text-2xl" />
            <span>ASP.NET</span>
          </div>

          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
            <SiTailwindcss className="text-sky-500 text-2xl" />
            <span>Tailwind CSS</span>
          </div>

          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
            <DiMysql className="text-red-600 text-2xl" />
            <span>SQL Server</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;
