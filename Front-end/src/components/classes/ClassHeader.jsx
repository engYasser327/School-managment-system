import axios from "axios";
import React, { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { FiDownload, FiPlus } from "react-icons/fi";
import Modal from "react-modal";

Modal.setAppElement("#root");

const ClassHeader = ({
  formData,
  teachers,
  handleChange,
  setFormData,
  Classes,
  setClasses,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleAdd = async (e) => {
    e.preventDefault();

    if (
      !formData.className.trim() ||
      !formData.teacherId ||
      !formData.room.trim()
    ) {
      toast.error("Please fill all fields.");
      return;
    }

    try {
      const add = {
        ClassName: formData.className,
        TeacherId: Number(formData.teacherId),
        Room: formData.room,
      };

      await axios.post("https://localhost:7224/api/Class", add);

      setFormData({
        classId: 0,
        className: "",
        teacherId: "",
        room: "",
      });
      toast.success("Class added successfully.");
      setIsOpen(false);
      const classes = await axios.get("https://localhost:7224/api/Class");
      setClasses(classes.data);
    } catch (err) {
      console.log("ERROR FULL:", err.response?.data);
      toast.error("Something went wrong ");
    }
  };

  return (
    <div>
            <Toaster position="top-right" reverseOrder={false} />
      <div>
        <Modal
          isOpen={isOpen}
          className="w-[55%] max-w-xl bg-white rounded-2xl shadow-xl outline-none mx-auto -mt-4"
          overlayClassName="fixed inset-0 bg-black/50 flex items-start justify-center z-50 overflow-auto px-4 py-10"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-8 py-5 border-b">
            <h2 className="text-3xl font-bold text-gray-900">Adding Class</h2>

            <button
              onClick={() => setIsOpen(false)}
              className="text-3xl text-gray-500 hover:text-red-500"
            >
              ✕
            </button>
          </div>

          {/* Body */}
          <div className="p-8 space-y-6">
            {/* Class Name */}
            <div>
              <label className="block text-lg font-semibold mb-2">
                Class Name *
              </label>

              <input
                type="text"
                name="className"
                value={formData.className}
                onChange={handleChange}
                placeholder="e.g. Grade 10-A"
                className="w-full border rounded-2xl px-5 py-4 text-lg outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Teacher */}
            <div>
              <label className="block text-lg font-semibold mb-2">
                Class Teacher
              </label>

              <select
                name="teacherId"
                value={formData.teacherId}
                onChange={handleChange}
                className="w-full border rounded-2xl px-5 py-4 text-lg outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select Teacher</option>

                {teachers.map((teacher) => (
                  <option key={teacher.teacherId} value={teacher.teacherId}>
                    {teacher.fullName}
                  </option>
                ))}
              </select>
            </div>

            {/* Room */}
            <div>
              <label className="block text-lg font-semibold mb-2">Room</label>

              <input
                type="text"
                name="room"
                value={formData.room}
                onChange={handleChange}
                placeholder="e.g. Room 101"
                className="w-full border rounded-2xl px-5 py-4 text-lg outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex gap-4 px-8 py-5 border-t">
            <button
              onClick={handleAdd}
              className="flex-1 bg-linear-to-r from-blue-600 to-green-500 text-white py-4 rounded-2xl text-lg font-semibold hover:opacity-90"
            >
              Add Class
            </button>

            <button
              onClick={() => setIsOpen(false)}
              className="px-10 py-4 border rounded-2xl text-lg font-semibold hover:bg-gray-100"
            >
              Cancel
            </button>
          </div>
        </Modal>
      </div>
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Classes Management
          </h1>

          <p className="text-slate-500 mt-1 ">
            {Classes.length} classes configured
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-green-500 px-4 py-2 text-white font-semibold hover:shadow-lg transition"
          >
            <FiPlus />
            Add Class
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClassHeader;
