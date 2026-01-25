import { useState, useEffect, useCallback } from "react";
import { useParams } from "react-router-dom";
import Cookies from "js-cookie";
import TaskDetailPageItem from "../TaskDetailPageItem";

const TaskDetailPage = () => {
  const { id } = useParams();
  const [getSingleTask, setSingleTask] = useState([]);
  const jwtToken = Cookies.get("jwt_token");

  const getSingleTaskDetails = useCallback(async () => {
    const url = `https://collaborative-task-manager-backend-kai7.onrender.com/task/get_task?task_id=${id}`;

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
      const updatedData = data.map((task) => ({
        taskId: task.task_id,
        taskTitle: task.task_title,
        assignedToId: task.assigned_to_id,
        creatorId: task.creator_id,
        assignedTo: task.assigned_to_name,
        taskDescription: task.task_description,
        status: task.task_status,
        priority: task.task_priority,
        dueDate: task.task_duedate,
      }));
      setSingleTask(updatedData);
    }
  }, [id, jwtToken]);

  useEffect(() => {
    getSingleTaskDetails();
  }, [getSingleTaskDetails]);

  return (
    <div className="flex flex-col items-center justify-center w-full h-full">
      <h1 className="text-black font-bold text-[25px] text-center">
        Task Details
      </h1>
      <ul className="w-[500px] h-fit p-6 rounded-xl shadow-lg bg-[#ffffff]">
        {getSingleTask.map((task) => (
          <TaskDetailPageItem
            key={task.taskId}
            taskDetails={task}
            getSingleTaskDetails={getSingleTaskDetails}
          />
        ))}
      </ul>
    </div>
  );
};

export default TaskDetailPage;
