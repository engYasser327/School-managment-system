import React from "react";
import DashboardHero from "../components/Dashboard/DashboardHero";
import DashboardCard from "../components/Dashboard/DashboardCard";
import Echarts from "../components/Dashboard/Echarts";
import RecentStudents from "../components/Dashboard/RecentStudents";

const DashboardPage = () => {
  return (
    <main className="flex-1 overflow-y-auto bg-slate-100 p-6">
      <div className="w-full space-y-8">
        <DashboardHero />

       
          <DashboardCard />
          <Echarts />
          <div>
            {/* <RecentStudents/> */}
          </div>
      </div>
    </main>
  );
};

export default DashboardPage;
