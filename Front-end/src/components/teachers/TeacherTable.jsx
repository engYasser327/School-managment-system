import axios from "axios";
import React, { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { FiSearch } from "react-icons/fi";
import Modal from "react-modal";

Modal.setAppElement("#root");

const TeacherTable = ({
  teachers,
  fetchTeachers,
  setFormData,
  formData,
  handleChange,
}) => {
  const [Search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };
  const handleEdit = (teacher) => {
    setIsOpen(true);
    setSelectedId(teacher.teacherId);

    setFormData({
      teacherId: selectedId,
      fullName: teacher.fullName,
      email: teacher.email,
      phone: teacher.phone,
      specialization: teacher.specialization,
    });
  };
  //
  const handleUpdate = async () => {
    console.log(selectedId);
    try {
      const payload = {
        TeacherId: selectedId,
        FullName: formData.fullName,
        Email: formData.email,
        Phone: formData.phone,
        Specialization: formData.specialization,
      };
      if (
        !formData.fullName.trim() ||
        !formData.email.trim() ||
        !formData.phone.trim() ||
        !formData.specialization.trim()
      ) {
        toast.error("Please fill all required fields.");
        return;
      }

      if (!isValidEmail(formData.email)) {
        toast.error("Please enter a valid email address");
        return;
      }
      await axios.put(`https://localhost:7224/api/Teacher`, payload);

      toast.success("Teacher updated successfully");
      setIsOpen(false);
      fetchTeachers();
    } catch (error) {
      toast.error("Update failed");
    }
  };

  const handleDelete = (teacherId, teacherName) => {
    toast(
      (t) => (
        <div>
          <p>
            Are you sure you want to delete <b>{teacherName}</b>?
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
                    `https://localhost:7224/api/Teacher/${teacherId}`,
                  );

                  toast.success(res.data);
                  fetchTeachers();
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

                  if (message.toLowerCase().includes("assigned")) {
                    toast.error("❌ Teacher is assigned to a class");
                  } else if (message.toLowerCase().includes("not found")) {
                    toast.error("Teacher not found");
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
  const filteredTeachers = teachers.filter(
    (t) => (
      t?.fullName?.toLowerCase().includes(Search.toLowerCase()),
      t?.email?.toLowerCase().includes(Search.toLowerCase())
    ),
  );

  return (
    <div>
      {/* <Toaster position="top-right" reverseOrder={false} /> */}
      <div>
        {/* Modal */}
        <Modal
          isOpen={isOpen}
          className="w-[95%] max-w-130 bg-white rounded-2xl shadow-xl outline-none mx-auto -mt-5"
          overlayClassName="fixed inset-0 bg-black/50 flex items-start justify-center z-50 overflow-auto px-4 py-10"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <h2 className="text-lg font-semibold text-gray-800">
              Update Teacher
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
                placeholder="teacher@school.com"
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

            {/* Specialization */}
            <div>
              <label className="text-sm font-medium text-gray-700">
                Specialization
              </label>

              <input
                type="text"
                name="specialization"
                value={formData.specialization}
                onChange={handleChange}
                placeholder="Math, Physics, English..."
                className="w-full mt-1 border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex flex-col sm:flex-row gap-3 px-6 py-4 border-t">
            <button
              type="submit"
              onClick={handleUpdate}
              className="flex-1 bg-linear-to-r from-blue-600 to-green-500 text-white py-3 rounded-xl font-semibold hover:opacity-90"
            >
              Update Teacher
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
      <div className="bg-white rounded-2xl border p-4 border-none shadow-sm mb-6">
        <div className="flex flex-col xl:flex-row gap-4">
          {/* Search */}

          <div className="relative flex-4">
            <FiSearch
              className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
              size={20}
            />

            <input
              type="text"
              value={Search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Teachers..."
              className="w-full rounded-xl border py-3 pl-14 pr-4 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>
      <table className="w-full border border-gray-300 shadow-xl rounded-2xl">
        <thead className="bg-gray-50 text-gray-600 uppercase text-sm">
          <tr>
            <th className="px-6 py-4 text-left">Teacher</th>
            <th className="px-6 py-4 text-left">Contact</th>
            <th className="px-6 py-4 text-left">Specialization</th>
            <th className="px-6 py-4 text-left">Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredTeachers.map((teacher, index) => (
            <tr key={index} className="border-b hover:bg-gray-50">
              {/* Teacher */}
              <td className="px-6 py-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-green-600 text-white flex items-center justify-center font-bold">
                    {teacher.fullName?.substring(0, 2).toUpperCase()}
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {teacher.fullName}
                    </h3>
                    <p className="text-sm text-gray-500">
                      ID: {teacher.teacherId}
                    </p>
                  </div>
                </div>
              </td>

              {/* Contact */}
              <td className="px-6 py-4">
                <h4>{teacher.email}</h4>
                <p className="text-gray-500 text-sm">{teacher.phone}</p>
              </td>

              {/* Specialization */}
              <td className="px-6 py-4">
                <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full">
                  {teacher.specialization}
                </span>
              </td>

              {/* Actions */}
              <td className="px-6 py-4">
                <div className="flex gap-4">
                  <button
                    onClick={() => handleEdit(teacher)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      handleDelete(teacher.teacherId, teacher.fullName)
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
    </div>
  );
};

export default TeacherTable;
