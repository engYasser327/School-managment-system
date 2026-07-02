import axios from "axios";
import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import Modal from "react-modal";

Modal.setAppElement("#root");

const StudentTable = ({
  students,
  setStudents,
  formData,
  setFormData,
  handleChange,
  fetchStudents,
  Classes,
}) => {
  const [modalIsOpen, setIsOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
   const [numbermessage , setNumbermessage] = useState("");
  const [textmessage , settextmessage] = useState("");

  const isNumber = (v) => /^\d+$/.test(v);
const isText = (v) => v.trim().length > 0;

  const handleEdit = (student) => {
    setIsOpen(true);
    setSelectedId(student.studentId);

    setFormData({
      fullName: student.fullName,
      email: student.email,
      phone: student.phone,
      gender: student.gender,
      statuses: student.statuses,
      classId: student.classId,
    });
  };

  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

   if(!isText(formData.fullName)){
      settextmessage("Enter valid text!")
      setTimeout(() => {
        settextmessage("")
      },2000 )
      return;
    }
    if(!isText(formData.phone) || formData.phone.length < 7){
      setNumbermessage("Enter valid Number!")
      setTimeout(() => {
        setNumbermessage("")
      },2000 )
      return;
    }
  const handleUpdate = async () => {
    try {
      const update = {
        StudentId: selectedId,
        FullName: formData.fullName,
        Email: formData.email,
        Phone: formData.phone,
        Gender: formData.gender,
        Statuses: formData.statuses,
        ClassId: Number(formData.classId),
      };
      if (
        !formData.fullName.trim() ||
        !formData.email.trim() ||
        !formData.phone.trim() ||
        !formData.classId
      ) {
        toast.error("Please fill all required fields.");
        return;
      }
      if (!isValidEmail(formData.email)) {
        toast.error("Please enter a valid email address");
        return;
      }

      const res = await axios.put("https://localhost:7224/api/Student", update);

      toast.success(res.data);

      const studentsRes = await axios.get("https://localhost:7224/api/Student");
      setStudents(studentsRes.data);

      setIsOpen(false);
      setIsEdit(false);
    } catch (err) {
      console.log(err.response.data);
      toast.error("Error");
    }
  };
  const handleDelete = (studentId, studentName) => {
    toast(
      (t) => (
        <div>
          <p>
            Are you sure you want to delete <b>{studentName}</b>?
          </p>

          <div className="flex gap-2 mt-3 justify-end">
            <button
              onClick={() => toast.dismiss(t.id)}
              className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
            >
              No
            </button>

            <button
              onClick={() => {
                toast.dismiss(t.id);

                axios
                  .delete(`https://localhost:7224/api/Student/${studentId}`)
                  .then(() => {
                    toast.success("Student Deleted Successfully");
                    fetchStudents();
                  })
                  .catch(() => {
                    toast.error("Something went wrong");
                  });
              }}
              className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
            >
              Yes
            </button>
          </div>
        </div>
      ),
      {
        duration: 5000,
      },
    );
  };

  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />
      <div>
        {/* Modal */}
        <Modal
          isOpen={modalIsOpen}
          className="w-[95%] max-w-130 bg-white rounded-2xl shadow-xl outline-none mx-auto -mt-5"
          overlayClassName="fixed inset-0 bg-black/50 flex items-start justify-center z-50 overflow-auto px-4 py-10"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <h2 className="text-lg font-semibold text-gray-800">
              Register New Student
            </h2>

            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-500 hover:text-red-500 text-xl"
            >
              ✕
            </button>
          </div>

          {/* Body */}
          <div className="p-6 space-y-5">
            {/* Full Name */}

            <div>
              <label className="text-sm font-medium text-gray-700">
                Full Name *
              </label>

              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Ahmed Hassan Mohamed"
                className="w-full mt-1 border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <p className="text-red-600 text-xl font-extralight">{textmessage && textmessage}</p>

            {/* Email */}
            <div>
              <label className="text-sm font-medium text-gray-700">
                Email Address *
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="student@school.com"
                className="w-full mt-1 border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="text-sm font-medium text-gray-700">
                Phone Number *
              </label>

              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+252 61 234 5678"
                className="w-full mt-1 border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <p className="text-red-600 text-xl font-extralight">{numbermessage && numbermessage}</p>
            {/* Gender + Class */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Gender */}
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Gender
                </label>

                <div className="flex gap-2 mt-2">
                  <button
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        gender: "Male",
                      })
                    }
                    className={`flex-1 py-2 rounded-xl border ${
                      formData.gender === "Male"
                        ? "bg-blue-50 border-blue-500 text-blue-600"
                        : "text-gray-600"
                    }`}
                  >
                    Male
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        gender: "Female",
                      })
                    }
                    className={`flex-1 py-2 rounded-xl border ${
                      formData.gender === "Female"
                        ? "bg-blue-50 border-blue-500 text-blue-600"
                        : "text-gray-600"
                    }`}
                  >
                    Female
                  </button>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Status
                </label>

                <div className="flex gap-2 mt-2">
                  <button
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        statuses: "Active",
                      })
                    }
                    className={`flex-1 py-2 rounded-xl border ${
                      formData.statuses === "Active"
                        ? "bg-green-50 border-green-500 text-green-600"
                        : "text-gray-600"
                    }`}
                  >
                    Active
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        statuses: "Inactive",
                      })
                    }
                    className={`flex-1 py-2 rounded-xl border ${
                      formData.statuses === "Inactive"
                        ? "bg-red-50 border-red-500 text-red-600"
                        : "text-gray-600"
                    }`}
                  >
                    Inactive
                  </button>
                </div>
              </div>
              {/* Class */}
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Class
                </label>

                <select
                  name="classId"
                  value={formData.classId}
                  onChange={handleChange}
                  className="w-full mt-2 border rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Class</option>

                  {Classes.map((cls) => (
                    <option key={cls.classId} value={cls.classId}>
                      {cls.className}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex flex-col sm:flex-row gap-3 px-6 py-4 border-t">
            <button
              type="submit"
              onClick={handleUpdate}
              className="flex-1 bg-linear-to-r from-blue-600 to-green-500 text-white py-3 rounded-xl font-semibold hover:opacity-90"
            >
              Update Student
            </button>

            <button
              onClick={() => setIsOpen(false)}
              className="px-6 py-3 border rounded-xl text-gray-600 hover:bg-gray-100"
            >
              Cancel
            </button>
          </div>
        </Modal>
      </div>
      <table className="w-full border border-gray-300">
        <thead className="bg-gray-50 text-gray-600 uppercase text-sm">
          <tr>
            <th className="px-6 py-4 text-left">Student</th>
            <th className="px-6 py-4 text-left">Contact</th>
            <th className="px-6 py-4 text-left">Class</th>
            <th className="px-6 py-4 text-left">Status</th>
            <th className="px-6 py-4 text-left">Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student, index) => (
            <tr key={index} className="border-b hover:bg-gray-50">
              {/* Student */}
              <td className="px-6 py-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                    {student.fullName?.substring(0, 2).toUpperCase()}
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {student.fullName}
                    </h3>
                    <p className="text-sm text-gray-500">{student.gender}</p>
                  </div>
                </div>
              </td>

              {/* Contact */}
              <td className="px-6 py-4">
                <h4>{student.email}</h4>
                <p className="text-gray-500 text-sm">{student.phone}</p>
              </td>

              {/* Class */}
              <td className="px-6 py-4">
                <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full">
                  {student.className}
                </span>
              </td>

              {/* Status */}
              <td className="px-6 py-4">
                <span
                  className={`px-4 py-1 rounded-full text-sm font-medium ${
                    student.statuses === "Active"
                      ? "bg-green-100 text-green-600"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {student.statuses}
                </span>
              </td>

              {/* Actions */}
              <td className="px-6 py-4">
                <div className="flex gap-4">
                  <button
                    onClick={() => handleEdit(student)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() =>
                      handleDelete(student?.studentId, student.fullName)
                    }
                    className="text-red-600 hover:text-red-800"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default StudentTable;
