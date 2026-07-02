import React, { useEffect, useState } from "react";
import EnrollmentHead from "../components/enrollments/EnrollmentHead";
import EnrollmentCard from "../components/enrollments/EnrollmentCard";
import EnrollmentTable from "../components/enrollments/EnrollmentTable";
import axios from "axios";

const EnrollmentsPage = () => {
  const [formData, setFormData] = useState({
    studentId: "",
    classId: "",
    enrollmentDate: "",
    statuses: "Enrolled",
  });
  const [students, setStudents] = useState([]);
  const [Classes, setClasses] = useState([]);

  const fetchStudents = () => {
    axios.get("https://localhost:7224/api/Student").then((res) => {
      setStudents(res.data);
      // setFilteredStudents(res.data);
    });
  };
  const fetchClsses = () => {
    axios
      .get("https://localhost:7224/api/Class")
      .then((res) => setClasses(res.data));
  };

  

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "studentId" || name === "classId"
          ? Number(value)
          : value,
    }));
  };

  const [enrollments, setEnrollments] = useState([]);

  const fetchEnrollments = async () => {
    try {
      const res = await axios.get("https://localhost:7224/api/Enrollmen");

      setEnrollments(res.data);
    } catch (error) {
      console.error("Error fetching enrollments:", error);
    }
  };
useEffect(() => {
    fetchStudents();
    fetchClsses();
    fetchEnrollments()
  }, []);
  
  return (
    <div className="mt-14">
      <EnrollmentHead
        formData={formData}
        setFormData={setFormData}
        handleChange={handleChange}
        Classes={Classes}
        students={students}
        setEnrollments={setEnrollments}
      />
      <EnrollmentCard enrollments={enrollments}/>
      <EnrollmentTable
        formData={formData}
        setFormData={setFormData}
        handleChange={handleChange}
        Classes={Classes}
        students={students}
        enrollments={enrollments}
        fetchEnrollments={fetchEnrollments}
      />
    </div>
  );
};

export default EnrollmentsPage;
