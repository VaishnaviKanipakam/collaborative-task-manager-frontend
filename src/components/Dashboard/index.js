import { useEffect, useState, useCallback } from "react";
import Cookies from "js-cookie";

import "./index.css";

const Dashboard = () => {
  const [dashboardTaskCounts, setDashboardTaskCounts] = useState([]);
  const jwtToken = Cookies.get("jwt_token");
  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.result?.[0]?.user_id;

  const getDashboardTaskCounts = useCallback(async () => {
    const url = `https://collaborative-task-manager-backend-kai7.onrender.com/dashboard/tasks_counts?user_id=${userId}`;

    const options = {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwtToken}`,
      },
    };
    const response = await fetch(url, options);
    if (response.ok === true) {
      const data = await response.json();
      const updatedData = {
        tasksAssignedToMe: data.tasks_assigned_to_me,
        tasksCreatedByMe: data.tasks_created_by_me,
        overDueTasksThatAreAssignedToMe: data.overdue_tasks,
      };
      setDashboardTaskCounts(updatedData);
    }
  }, [userId, jwtToken]);

  useEffect(() => {
    getDashboardTaskCounts();
  }, [getDashboardTaskCounts]);

  return (
    <div className="dashboard-container box-border">
      <h1 className="text-black font-bold text-[25px] mb-7 self-center">
        Dashboard
      </h1>
      <div className="flex items-center justify-between w-full">
        <div className="flex flex-col items-center justify-center w-[250px]">
          <h3 className="text-[#303030] font-semibold text-[20px] ">
            My Assigned Tasks
          </h3>
          <h3 className="text-[#616161] font-semibold text-[20px] ">
            {dashboardTaskCounts.tasksAssignedToMe}
          </h3>
        </div>
        <div className="flex flex-col items-center justify-center w-[250px]">
          <h3 className="text-[#303030] font-semibold text-[20px] ">
            Tasks Created
          </h3>
          <h3 className="text-[#616161] font-semibold text-[20px] ">
            {dashboardTaskCounts.tasksCreatedByMe}
          </h3>
        </div>
        <div className="flex flex-col items-center justify-center w-[250px]">
          <h3 className="text-[#303030] font-semibold text-[20px] ">
            Overdue Tasks
          </h3>
          <h3 className="text-[#616161] font-semibold text-[20px] ">
            {dashboardTaskCounts.overDueTasksThatAreAssignedToMe}
          </h3>
        </div>
      </div>
      <div className="flex flex-col items-start justify-start mt-9">
        <h3 className="text-[#303030] font-semibold text-[20px] mb-5">
          Recent Activity
        </h3>
        <p className="text-[#616161] font-semibold text-[15px]">
          - Task "UI Fix" assigned to you
        </p>
        <p className="text-[#616161] font-semibold text-[15px]">
          - Task "API Bug" marked Completed
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
