import axios from "axios";
import React, { useEffect, useState } from "react";
import {
  FaBookOpen,
  FaChalkboardTeacher,
  FaFileAlt,
  FaLayerGroup,
  FaSchool,
  FaUserGraduate,
} from "react-icons/fa";

const DashboardCard = () => {
  const [counts, setCounts] = useState({
    students: 0,
    teachers: 0,
    classes: 0,
    enrollments: 0,
  });
  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const [students, teachers, classes, enrollments] = await Promise.all([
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

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      <div className="bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md C transition-all duration-300 hover:-translate-y-2 p-5 w-52 h-36 flex flex-col justify-between">
        {/* icon */}
        <div className="w-10 h-10 flex items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
          <FaUserGraduate />
        </div>

        {/* content */}
        <div className="">
          <h2 className="text-xl font-bold text-gray-800">
            +{counts.students}
          </h2>
          <p className="text-sm text-gray-500">TOTAL STUDENTS</p>
        </div>
      </div>
      <div className="bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-2 p-5 w-52 h-36 flex flex-col justify-between">
        {/* icon */}
        <div className="w-10 h-10 flex items-center justify-center rounded-2xl bg-green-100 text-green-600">
          <FaChalkboardTeacher />
        </div>

        {/* content */}
        <div className="">
          <h2 className="text-xl font-bold text-gray-800">{counts.teachers}</h2>
          <p className="text-sm text-gray-500">TOTAL TEACHERS</p>
        </div>
      </div>
      <div className="bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-2 p-5 w-52 h-36 flex flex-col justify-between">
        {/* icon */}
        <div className="w-10 h-10 flex items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
          <FaLayerGroup />
        </div>

        {/* content */}
        <div className="">
          <h2 className="text-xl font-bold text-gray-800">{counts.classes}</h2>
          <p className="text-md text-gray-500">TOTAL CLASSES</p>
        </div>
      </div>
      <div className="bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-2 p-5 w-52 h-36 flex flex-col justify-between">
        {/* icon */}
        <div className="w-10 h-10 flex items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
          <FaFileAlt />
        </div>
        {/* content */}
        <div className="">
          <h2 className="text-xl font-bold text-gray-800">
            +{counts.enrollments}
          </h2>
          <p className="text-sm text-gray-500">ENROLLMENTS</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardCard;
