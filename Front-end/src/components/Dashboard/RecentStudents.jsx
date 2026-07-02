import axios from 'axios';
import React, { useEffect, useState } from 'react'

const RecentStudents = () => {
   const [students, setStudents] = useState([]);
   const [classes , setclasses] = useState([])
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStudents();
  }, []);

    useEffect(() => {
        axios.get("https://localhost:7224/api/Class")
        .then((res) => {setclasses(res.data)} )
    })
  const getStudents = async () => {
    try {
      const res = await axios.get(
        "https://localhost:7224/api/Student"
      );

      setStudents(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-5">Loading...</div>;
  }

  return (
    <div className="bg-white rounded-2xl shadow">

      <div className="flex justify-between items-center border-b p-5">
        <h2 className="text-xl font-semibold">
          Recent Students
        </h2>

        <button className="text-blue-600">
          All Students →
        </button>
      </div>

      {students.map((student) => (
        <div
          key={student._id}
          className="flex justify-between items-center p-5 border-b"
        >
          <div className="flex gap-4 items-center">

            <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex justify-center items-center">
              {student.FullName}
            </div>

            <div>
              <h3 className="font-semibold">
                {student.FullName}
              </h3>

              <p className="text-gray-500 text-sm">
                {student.className} • {student.admissionDate}
              </p>
            </div>

          </div>

          <span className="bg-green-100 text-green-700 px-4 py-1 rounded-full">
            {student.statuses}
          </span>
        </div>
      ))}
    </div>
  );
}

export default RecentStudents