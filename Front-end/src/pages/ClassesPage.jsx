import React, { useEffect, useState } from "react";
import ClassHeader from "../components/classes/ClassHeader";
import axios from "axios";
import ClassTable from "../components/classes/ClassTable";

const ClassesPage = () => {
  const [Classes, setClasses] = useState([]);
  const [formData, setFormData] = useState({
    classId: 0,
    className: "",
    teacherId: "",
    room: "",
  });
  const [teachers, setTeachers] = useState([]);

  useEffect(() => {
    axios
      .get("https://localhost:7224/api/Teacher")
      .then((res) => setTeachers(res.data))
      .catch((err) => console.log(err));
  }, []);

  const fetchClsses = () => {
    axios
      .get("https://localhost:7224/api/Class")
      .then((res) => setClasses(res.data));
  };
  useEffect(() => {
    fetchClsses();
  }, []);
  const handleChange = (e) => {
  const { name, value } = e.target;

  setFormData((prev) => ({
    ...prev,
    [name]: name === "teacherId" ? Number(value) : value,
  }));
};
  return (
    <div className="mt-14">
      <ClassHeader
        formData={formData}
        setFormData={setFormData}
        teachers={teachers}
        handleChange={handleChange}
        Classes={Classes}
        setClasses={setClasses}
        fetchClsses={fetchClsses}
      />
      <ClassTable Classes={Classes} fetchClsses={fetchClsses} setFormData={setFormData} formData={formData} 
      handleChange={handleChange} teachers={teachers} setClasses={setClasses}/>
    </div>
  );
};

export default ClassesPage;
