import axios from "axios";
import React, { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { FiPlus } from "react-icons/fi";
import Modal from "react-modal";

Modal.setAppElement("#root");

const EnrollmentHead = ({
  students,
  Classes,
  setFormData,
  handleChange,
  formData,
  setEnrollments,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleAdd = async (e) => {
    e.preventDefault();

    if (
      !formData.studentId ||
      !formData.classId ||
      !formData.enrollmentDate ||
      !formData.statuses
    ) {
      toast.error("Please fill all fields.");
      return;
    }

    try {
      const add = {
        StudentId: Number(formData.studentId),
        ClassId: Number(formData.classId),
        EnrollmentDate: formData.enrollmentDate,
        Statuses: formData.statuses,
      };

      await axios.post("https://localhost:7224/api/Enrollmen", add);

      setFormData({
        studentId: "",
        classId: "",
        enrollmentDate: "",
        statuses: "Enrolled",
      });

      toast.success("Enrollment added successfully.");
      setIsOpen(false);

      const res = await axios.get("https://localhost:7224/api/Enrollmen");
      setEnrollments(res.data);
    } catch (err) {
      console.log("ERROR:", err.response?.data);
      toast.error(err.response?.data || "Something went wrong.");
    }
  };

  return (
    <div>
      <div>
        <Toaster position="top-right" reverseOrder={false} />

        <div>
          <Modal
            isOpen={isOpen}
             onRequestClose={false}
            onRequestClose={() => setIsOpen(false)}
            className="w-[95%] sm:w-[90%] md:w-[80%] lg:w-175 max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-xl outline-none mx-auto"
            overlayClassName="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b px-5 py-4 sm:px-8 sm:py-5">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                New Enrollment
              </h2>

              <button
                onClick={() => setIsOpen(false)}
                className="text-2xl text-gray-500 hover:text-red-500"
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-8 space-y-5">
              {/* Student */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Student
                </label>

                <select
                  name="studentId"
                  value={formData.studentId}
                  onChange={handleChange}
                  className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Student</option>
                  {students.map((s) => (
                    <option key={s.studentId} value={s.studentId}>
                      {s.fullName}
                    </option>
                  ))}
                </select>
              </div>

              {/* Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Class */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Class
                  </label>

                  <select
                    name="classId"
                    value={formData.classId}
                    onChange={handleChange}
                    className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select Class</option>

                    {Classes.map((c) => (
                      <option key={c.classId} value={c.classId}>
                        {c.className}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Date */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Enroll Date
                  </label>

                  <input
                    type="date"
                    name="enrollmentDate"
                    value={formData.enrollmentDate}
                    onChange={handleChange}
                    className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Status */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold mb-2">
                    Status
                  </label>

                  <select
                    name="statuses"
                    value={formData.statuses}
                    onChange={handleChange}
                    className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Enrolled">Enrolled</option>
                    <option value="Completed">Completed</option>
                    <option value="Dropped">Dropped</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="border-t p-5 sm:px-8 sm:py-5 flex flex-col-reverse sm:flex-row gap-3">
              <button
                onClick={() => setIsOpen(false)}
                className="w-full sm:w-auto px-8 py-3 border rounded-xl font-semibold hover:bg-gray-100"
              >
                Cancel
              </button>

              <button
                onClick={handleAdd}
                className="w-full flex-1 bg-linear-to-r from-blue-600 to-green-500 text-white py-3 rounded-xl font-semibold hover:opacity-90"
              >
                Create Enrollment
              </button>
            </div>
          </Modal>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Enrollments</h1>

          <p className="text-slate-500"> total enrollment records</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-green-500 px-2 py-2 text-white font-semibold hover:shadow-lg transition"
          >
            <FiPlus />
            New Enrollment
          </button>
        </div>
      </div>
    </div>
  );
};

export default EnrollmentHead;
