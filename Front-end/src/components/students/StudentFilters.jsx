import { FiSearch, FiChevronDown } from "react-icons/fi";
import { useState, useEffect } from "react";

const StudentFilter = ({ students, setFilteredStudents, Classes }) => {
  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("All");
  const [status, setStatus] = useState("All");
  const [className, setClassName] = useState("All");

  useEffect(() => {
    let filtered = [...students];

    if (search) {
      filtered = filtered.filter((s) =>
        s.fullName?.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (gender !== "All") {
      filtered = filtered.filter((s) => s.gender === gender);
    }

    if (status !== "All") {
      filtered = filtered.filter((s) => s.statuses === status);
    }

    if (className !== "All") {
      filtered = filtered.filter((s) => s.className === className);
    }

    setFilteredStudents(filtered);
  }, [search, gender, status, className, students]);

  return (
    <div className="bg-white rounded-2xl  p-4 shadow-sm mb-6">
      <div className="flex flex-col xl:flex-row gap-4">

        {/* SEARCH */}
        <div className="relative flex-4">
          <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search students..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border py-3 pl-14 pr-4 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* GENDER */}
        <div className="relative w-full sm:w-52 flex-1">
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="appearance-none w-full rounded-xl border py-3 px-5 bg-white outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All Genders</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
        </div>

        {/* STATUS */}
        <div className="relative w-full sm:w-52 flex-1">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="appearance-none w-full rounded-xl border py-3 px-5 bg-white outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
          <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
        </div>

        {/* CLASS */}
        <div className="relative w-full sm:w-52 flex-1">
          <select
            value={className}
            onChange={(e) => setClassName(e.target.value)}
            className="appearance-none w-full rounded-xl border py-3 px-5 bg-white outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All Classes</option>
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
  );
};

export default StudentFilter;