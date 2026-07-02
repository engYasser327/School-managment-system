import axios from "axios";
import StudentFilter from "../components/students/StudentFilters";
import StudentHeader from "../components/students/StudentHeader";
import StudentTable from "../components/students/StudentTable";
import { useEffect, useState } from "react";

const StudentsPage = () => {
  const [students, setStudents] = useState([]);
  const [Classes, setClasses] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    gender: "Male",
    statuses : "",
    classId: 0,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const fetchStudents = () => {
    axios
      .get("https://localhost:7224/api/Student")
      .then((res) => {setStudents(res.data)
        setFilteredStudents(res.data)
      });
  };
  const fetchClsses = () => {
    axios
      .get("https://localhost:7224/api/Class")
      .then((res) => setClasses(res.data));
  };

  useEffect(() => {
    fetchStudents();
    fetchClsses();
  }, []);

  
  const handleUpdate = async (id, data) => {
    await axios.put(`https://localhost:7224/api/Student/${id}`, data);
    fetchStudents();
  };

  return (
    <div className="mt-14">
      <StudentHeader
        Classes={Classes}
        students={students}
        setStudents={setStudents}
        formData={formData}
        setFormData={setFormData}
        handleChange={handleChange}
      />
      <StudentFilter
        students={students}
        setStudents={setStudents}
        Classes={Classes}
        setFilteredStudents={setFilteredStudents}
      />
      <StudentTable
        students={filteredStudents}
        formData={formData}
        handleChange={handleChange}
        Classes={Classes}
        fetchStudents={fetchStudents}
        setFormData={setFormData}
        setStudents={setStudents}
  
        onUpdate={handleUpdate}
      />
    </div>
  );
};

export default StudentsPage;
