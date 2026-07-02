import axios from "axios";
import React, { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import {
  FiChevronDown,
  FiEdit2,
  FiMapPin,
  FiSearch,
  FiTrash2,
  FiUsers,
} from "react-icons/fi";
import { PiStudent } from "react-icons/pi";
import Modal from "react-modal";

Modal.setAppElement("#root");

const ClassTable = ({
  Classes,
  fetchClsses,
  setFormData,
  formData,
  handleChange,
  teachers,
  setClasses,
}) => {
  const [selectedId, setSelectedId] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [Search, setSearch] = useState("");
  const [classFilter, setClassFilter] = useState("");

  const openEditModal = (item) => {
    setIsOpen(true);
    setSelectedId(item.classId);

    setFormData({
      classId: selectedId,
      className: item.className,
      teacherId: item.teacherId,
      room: item.room,
    });
  };
  //
  const handleUpdate = async (e) => {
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
      const payload = {
        ClassId: selectedId,
        ClassName: formData.className,
        TeacherId: Number(formData.teacherId),
        Room: formData.room,
      };

      // EDIT
      await axios.put(`https://localhost:7224/api/Class`, payload);
      setIsOpen(false);
      //   fetchClasses();
      toast.success("Class updated successfully.");

      const classes = await axios.get("https://localhost:7224/api/Class");
      setClasses(classes.data);

      setFormData({
        classId: 0,
        className: "",
        teacherId: "",
        room: "",
      });
    } catch (err) {
      console.log(err.response?.data);
      toast.error(err.response?.data?.title || "Something went wrong");
    }
  };

  //
  const filteredClasses = Classes.filter((item) => {
    const matchesSearch = item.className
      .toLowerCase()
      .includes(Search.toLowerCase());

    const matchesClass = classFilter === "" || item.className === classFilter;

    return matchesSearch && matchesClass;
  });
  const handleDelete = (classId, className) => {
    toast(
      (t) => (
        <div>
          <p>
            Are you sure you want to delete <b>{className}</b>?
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
                    `https://localhost:7224/api/Class/${classId}`,
                  );

                  toast.success(res.data);
                  fetchClsses();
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
                    toast.error("❌ Class is assigned to students/teacher");
                  } else if (message.toLowerCase().includes("not found")) {
                    toast.error("Class not found");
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
              onClick={handleUpdate}
              className="flex-1 bg-linear-to-r from-blue-600 to-green-500 text-white py-4 rounded-2xl text-lg font-semibold hover:opacity-90"
            >
              Update Class
            </button>

            <button
              onClick={() => {
                setIsOpen(false);
              }}
              className="px-10 py-4 border rounded-2xl text-lg font-semibold hover:bg-gray-100"
            >
              Cancel
            </button>
          </div>
        </Modal>
      </div>
      <div className="bg-white rounded-2xl  p-4 shadow-sm mb-6">
        <div className="flex flex-col xl:flex-row gap-4">
          {/* SEARCH */}
          <div className="relative flex-4">
            <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search classes..."
              value={Search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border py-3 pl-14 pr-4 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          {/* CLASS */}
          <div className="relative w-full sm:w-52 flex-1">
            <select
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value)}
              className="appearance-none w-full rounded-xl border py-3 px-5 bg-white outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Classes</option>
              {Classes?.map((c, index) => (
                <option key={index} value={c.className}>
                  {c.className}
                </option>
              ))}
            </select>
            <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredClasses.map((item) => (
          <div
            key={item.classId}
            className="bg-white rounded-3xl shadow-md border border-gray-100 p-7 hover:shadow-lg transition"
          >
            {/* Header */}
            <div className="flex justify-between items-start">
              <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-blue-700 to-blue-400 flex items-center justify-center text-white text-2xl font-bold">
                {item.className.slice(-2)}
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => openEditModal(item)}
                  className="text-blue-600 hover:text-blue-800 text-xl"
                >
                  <FiEdit2 />
                </button>

                <button
                  onClick={() => handleDelete(item.classId, item.className)}
                  className="text-red-500 hover:text-red-700 text-xl"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="mt-6 space-y-4">
              <h2 className="text-3xl font-bold text-gray-900">
                {item.className}
              </h2>

              <div className="flex items-center gap-3 text-gray-600">
                <FiMapPin className="text-lg" />
                <span>{item.room}</span>
              </div>

              <div className="flex items-center gap-3 text-gray-600">
                <PiStudent className="text-lg" />
                <span>{item.teacherName}</span>
              </div>

              <div className="flex items-center gap-3 text-gray-600">
                <FiUsers className="text-lg" />
                <span>{item.studentCount} Students</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClassTable;
