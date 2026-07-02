import React, { useEffect, useState } from "react";
import TeacherHeader from "../components/teachers/TeacherHeader";

import axios from "axios";
import TeacherTable from "../components/teachers/TeacherTable";
import { Toaster } from "react-hot-toast";

const TeachersPage = () => {
  const [teachers, setTeachers] = useState([]);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    specialization: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // 🔄 Fetch function (reusable)
  const fetchTeachers = async () => {
    try {
      const res = await axios.get("https://localhost:7224/api/Teacher");
      setTeachers(res.data);
    } catch (err) {
      console.log("Error fetching teachers:", err);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  return (
    <div className="mt-14">
      <Toaster position="top-right" reverseOrder={false} />

      <TeacherHeader
        teachers={teachers}
        setTeachers={setTeachers}
        fetchTeachers={fetchTeachers}
        setFormData={setFormData}
        formData={formData}
        handleChange={handleChange}
      />
      <TeacherTable
        teachers={teachers}
        setTeachers={setTeachers}
        fetchTeachers={fetchTeachers}
        setFormData={setFormData}
        formData={formData}
        handleChange={handleChange}
      />
    </div>
  );
};

export default TeachersPage;
