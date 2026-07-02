import axios from "axios";
import React, { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { FiChevronDown, FiSearch } from "react-icons/fi";
import Modal from "react-modal";

Modal.setAppElement("#root");

const EnrollmentTable = ({
  formData,
  handleChange,
  setFormData,
  Classes,
  students,
  enrollments,
  fetchEnrollments,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState("");
  const [Search , setSearch] = useState("")

  const clearForm = () => {
    setFormData({
      enrollmentId: 0,
      studentId: "",
      classId: "",
      enrollmentDate: "",
      statuses: "Enrolled",
    });

    setIsOpen(false);
  };
  const handleEdit = (e) => {
    setIsOpen(true);

    setFormData({
      enrollmentId: e.enrollmentId,
      studentId: Number(e.studentId),
      classId: Number(e.classId),
      enrollmentDate: e.enrollmentDate.split("T")[0],
      statuses: e.statuses,
    });
  };

  ///
  const handleUpdate = async () => {
    try {
      const payload = {
        enrollmentId: formData.enrollmentId,
        studentId: Number(formData.studentId),
        classId: Number(formData.classId),
        enrollmentDate: formData.enrollmentDate,
        statuses: formData.statuses,
      };
      if (
        !formData.studentId?.toString().trim() ||
        !formData.classId?.toString().trim() ||
        !formData.enrollmentDate?.trim() ||
        !formData.statuses?.trim()
      ) {
        toast.error("Please fill all fields.");
        return;
      }
      await axios.put(`https://localhost:7224/api/Enrollmen`, payload);

      toast.success("Updated successfully");
      fetchEnrollments();
      clearForm();
    } catch (error) {
      toast.error("Update failed");
    }
  };
  const handleDelete = (enrollmentId, studentName) => {
    toast(
      (t) => (
        <div>
          <p>
            Are you sure you want to delete <b>{studentName}</b>'s enrollment?
          </p>

          <div className="flex gap-2 mt-3 justify-end">
            <button
              onClick={() => toast.dismiss(t.id)}
              className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
            >
              No
            </button>

            <button
              onClick={async () => {
                toast.dismiss(t.id);

                try {
                  const res = await axios.delete(
                    `https://localhost:7224/api/Enrollmen/${enrollmentId}`,
                  );

                  toast.success(res.data);

                  fetchEnrollments();
                } catch (error) {
                  const data = error.response?.data;

                  let message = "Something went wrong";

                  if (typeof data === "string") {
                    message = data;
                  } else if (data?.title) {
                    message = data.title;
                  } else if (data?.detail) {
                    message = data.detail;
                  } else if (data?.message) {
                    message = data.message;
                  }

                  if (message.toLowerCase().includes("not found")) {
                    toast.error("Enrollment not found");
                  } else {
                    toast.error(message);
                  }
                }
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
  //
  const filteredEnrollments = enrollments.filter((item) => {
    const matchesSearch =
      item.studentName?.toLowerCase().includes(Search) ||
      item.className?.toLowerCase().includes(Search);

    const matchesStatus = statusFilter === "" || item.statuses === statusFilter;

    return matchesSearch && matchesStatus;
  });
  return (
    <div>
      <Toaster position="top-right" reverseOrder={false} />
      <div>
        <Modal
          isOpen={isOpen}
          onRequestClose={clearForm}
          className="w-[95%] sm:w-[90%] md:w-[80%] lg:w-175 max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-xl outline-none mx-auto"
          overlayClassName="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b px-5 py-4 sm:px-8 sm:py-5">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
              Update Enrollment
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
              onClick={clearForm}
              className="w-full sm:w-auto px-8 py-3 border rounded-xl font-semibold hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              onClick={handleUpdate}
              className="w-full flex-1 bg-linear-to-r from-blue-600 to-green-500 text-white py-3 rounded-xl font-semibold hover:opacity-90"
            >
              Upate Enrollment
            </button>
          </div>
        </Modal>
      </div>

      <div className="bg-white rounded-2xl  p-4 shadow-sm my-4">
        <div className="flex flex-col xl:flex-row gap-4">
          {/* SEARCH */}
          <div className="relative flex-4">
            <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by students or classes..."
                value={Search}
                onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border py-3 pl-14 pr-4 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          {/* CLASS */}
          <div className="relative w-full sm:w-52 flex-1">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="appearance-none w-full rounded-xl border py-3 px-5 bg-white outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Status</option>
              <option>Enrolled</option>
              <option>Completed</option>
              <option>Dropped</option>
            </select>
            <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
          </div>
        </div>
      </div>
      <div className="bg-white rounded-2xl shadow-md overflow-x-auto">
        <table className="w-full text-sm text-left">
          {/* HEADER */}
          <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-6 py-4">Student</th>
              <th className="px-6 py-4">Class</th>
              <th className="px-6 py-4">Enroll Date</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {filteredEnrollments.length > 0 ? (
              filteredEnrollments.map((e) => (
                <tr
                  key={e.enrollmentId}
                  className="border-b hover:bg-gray-50 transition"
                >
                  {/* STUDENT */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full bg-green-600 text-white flex items-center justify-center font-bold">
                        {e.studentName
                          ?.split(" ")
                          .map((n) => n[0])
                          .join("")
                          .toUpperCase()}
                      </div>

                      <div>
                        <div className="font-semibold text-gray-900">
                          {e.studentName}
                        </div>
                        <div className="text-xs text-gray-500">
                          ID: {e.enrollmentId}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* CLASS */}
                  <td className="px-6 py-4 font-medium text-gray-700">
                    {e.className}
                  </td>

                  {/* DATE */}
                  <td className="px-6 py-4 text-gray-600">
                    {new Date(e.enrollmentDate).toLocaleDateString()}
                  </td>

                  {/* STATUS */}
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold
                ${
                  e.statuses === "Enrolled"
                    ? "bg-blue-100 border border-blue-300 text-blue-700"
                    : e.statuses === "Completed"
                      ? "bg-green-100 border border-green-300 text-green-700"
                      : "bg-red-100 border border-red-300 text-red-700"
                }`}
                    >
                      {e.statuses}
                    </span>
                  </td>

                  {/* ACTIONS */}
                  <td className="px-6 py-4 text-right space-x-4">
                    <button
                      onClick={() => handleEdit(e)}
                      className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        handleDelete(e.enrollmentId, e.studentName)
                      }
                      className="text-red-600 hover:text-red-800 font-medium"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center py-10 text-gray-500">
                  No enrollments found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EnrollmentTable;
