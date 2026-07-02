import React from "react";

const EnrollmentCard = ({enrollments}) => {
  const enrolledCount = enrollments.filter(
    (e) => e.statuses === "Enrolled",
  ).length;
  const completedCount = enrollments.filter(
    (e) => e.statuses === "Completed",
  ).length;
  const droppedCount = enrollments.filter(
    (e) => e.statuses === "Dropped",
  ).length;
  return (
    <div>
      <div className="grid lg:grid-cols-3 grid-cols-1 gap-5">
        <div className="bg-white py-4 text-center rounded-2xl shadow-gray-300 shadow-sm">
          <h2 className="text-2xl font-bold text-blue-600">{enrolledCount}</h2>
          <p className="pt-2 text-gray-500">Enrolled</p>
        </div>
        <div className="bg-white py-4 text-center  rounded-2xl shadow-gray-300 shadow-sm">
          <h2 className="text-2xl font-bold text-green-600">{completedCount}</h2>
          <p className="pt-2 text-gray-500">Completed</p>
        </div>
        <div className="bg-white py-4 text-center  rounded-2xl shadow-gray-300 shadow-sm">
          <h2 className="text-2xl font-bold text-red-600">{droppedCount}</h2>
          <p className="pt-2 text-gray-500">Dropped</p>
        </div>
      </div>
    </div>
  );
};

export default EnrollmentCard;
