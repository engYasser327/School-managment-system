import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { FiPlus } from "react-icons/fi";
import Modal from "react-modal";

Modal.setAppElement("#root");

const TeacherHeader = ({
  teachers,
  setTeachers,
  fetchTeachers,
  setFormData,
  formData,
  handleChange,
}) => {
  const [modalIsOpen, setIsOpen] = useState(false);
  const [numbermessage, setNumbermessage] = useState("");
  const [textmessage, settextmessage] = useState("");

  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };
  const isNumber = (v) => /^\d+$/.test(v);
  const isText = (v) => v.trim().length > 0;
  //add
  const handleAdd = async (e) => {
    e.preventDefault();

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
     if(!isText(formData.fullName)){
      settextmessage("Enter valid text!")
      setTimeout(() => {
        settextmessage("")
      },2000 )
      return;
    }
     if(!isText(formData.specialization)){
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
    try {
      const add = {
        FullName: formData.fullName,
        Email: formData.email,
        Phone: formData.phone,
        Specialization: formData.specialization,
      };

      await axios.post("https://localhost:7224/api/Teacher", add);

      setFormData({
        teacherid: 0,
        fullName: "",
        email: "",
        phone: "",
        specialization: "",
      });

      toast.success("Teacher added successfully.");
      setIsOpen(false);

      const teachers = await axios.get("https://localhost:7224/api/Teacher");
      setTeachers(teachers.data);
    } catch (err) {
      console.log("ERROR FULL:", err.response?.data);
      toast.error("Something went wrong.");
    }
  };

  return (
    <div>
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
              Register Teacher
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
            <p className="text-red-600 text-xl font-extralight">{numbermessage && numbermessage}</p>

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
            <p className="text-red-600 text-xl font-extralight">{textmessage && textmessage}</p>
          </div>

          {/* Footer */}
          <div className="flex flex-col sm:flex-row gap-3 px-6 py-4 border-t">
            <button
              type="submit"
              onClick={handleAdd}
              className="flex-1 bg-linear-to-r from-blue-600 to-green-500 text-white py-3 rounded-xl font-semibold hover:opacity-90"
            >
              Save Teacher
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
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Student Management
          </h1>

          <p className="text-slate-500 mt-1 ">
            {" "}
            {teachers.length} Teachers found
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-green-500 px-2 py-2 text-white font-semibold hover:shadow-lg transition"
          >
            <FiPlus />
            Add Teacher
          </button>
        </div>
      </div>
    </div>
  );
};

export default TeacherHeader;
