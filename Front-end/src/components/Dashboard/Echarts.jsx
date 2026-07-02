import React, { useEffect, useState } from "react";
import ReactECharts from "echarts-for-react";
import axios from "axios";

const Echarts = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    axios.get("https://localhost:7224/api/Student")
      .then((res) => {
        setStudents(res.data);
      })
      .catch((err) => console.log(err));
  }, []);

  const activeCount = students.filter(s => s.statuses === "Active").length;
  const inactiveCount = students.filter(s => s.statuses === "InActive").length;

  const option = {
    title: {
      text: "Student Status",
      left: "center",
    },
    tooltip: {
      trigger: "item",
    },
    legend: {
      bottom: 0,
    },
    series: [
      {
        name: "Students",
        type: "pie",
        radius: "60%",
        data: [
          { value: activeCount, name: "Active" },
          { value: inactiveCount, name: "Inactive" },
        ],
        emphasis: {
          itemStyle: {
            shadowBlur: 15,
            shadowOffsetX: 0,
            shadowColor: "rgba(0,0,0,0.4)",
          },
        },
      },
    ],
  };

  return (
    <div className="bg-white rounded-2xl">
      <ReactECharts option={option} />
    </div>
  );
};

export default Echarts;