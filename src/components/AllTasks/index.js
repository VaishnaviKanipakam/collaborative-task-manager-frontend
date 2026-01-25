import { useState, useEffect, useCallback } from "react";
import Cookies from "js-cookie";
import TaskItem from "../TaskItem";
import CustomSelect from "../CustomSelect";

import "./index.css";

const AllTasks = () => {
  const [getAllTasksList, setGetAllTasksList] = useState([]);
  const [taskStatus, setTaskStatus] = useState("");
  const [taskPriority, setTaskPriority] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const jwtToken = Cookies.get("jwt_token");

  const renderTaskStatusFilter = () => {
    const statusOptions = [
      { value: "", label: "None" },
      { value: "To Do", label: "To Do" },
      { value: "In Progress", label: "In Progress" },
      { value: "Review", label: "Review" },
      { value: "Completed", label: "Completed" },
    ];
    return (
      <CustomSelect
        sx={{ width: "200px", marginRight: "10px" }}
        label="Status"
        required
        value={taskStatus}
        onChange={(e) => setTaskStatus(e.target.value)}
        options={statusOptions}
      />
    );
  };

  const renderTaskPriorityFilter = () => {
    const priorityOptions = [
      { value: "", label: "None" },
      { value: "Low", label: "Low" },
      { value: "Medium", label: "Medium" },
      { value: "High", label: "High" },
      { value: "Urgent", label: "Urgent" },
    ];
    return (
      <CustomSelect
        sx={{ width: "200px" }}
        label="Priority"
        required
        value={taskPriority}
        onChange={(e) => setTaskPriority(e.target.value)}
        options={priorityOptions}
      />
    );
  };

  const renderTaskDueDateFilter = () => {
    const dueDateSortOptions = [
      { value: "desc", label: "Due Date (Latest First)" },
      { value: "asc", label: "Due Date  (Earliest First)" },
    ];

    return (
      <CustomSelect
        sx={{ width: "200px" }}
        label="Sort By"
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
        options={dueDateSortOptions}
      />
    );
  };

  const getAllTasks = useCallback(async () => {
    const url = `https://collaborative-task-manager-backend-kai7.onrender.com/task/get_all_tasks?task_status=${taskStatus}&task_priority=${taskPriority}&due_date=${sortOrder}`;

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
      const updatedData = data.map((eachTask) => ({
        taskId: eachTask.task_id,
        taskTitle: eachTask.task_title,
        taskPriority: eachTask.task_priority,
        taskStatus: eachTask.task_status,
        taskDueDate: eachTask.task_duedate,
        taskAssignedTo: eachTask.assigned_to_name,
        taskCreater: eachTask.creator_name,
      }));
      setGetAllTasksList(updatedData);
    } 
  }, [taskStatus, taskPriority, sortOrder, jwtToken]);

  useEffect(() => {
    getAllTasks();
  }, [taskStatus, taskPriority, sortOrder, getAllTasks]);

  return getAllTasksList.length === 0 ? (
    <h1 className="text-black font-bold text-[25px] mb-5 flex flex-col items-center justify-center h-full box-border">
      Loading...
    </h1>
  ) : (
    <div className="all-tasks-contianer">
      <div className="w-full flex flex-col items-start justify-start mb-11">
        <h1 className="text-black font-bold text-[25px] ">All Tasks</h1>
        <div className="flex items-center">
          <h5 className="text-black font-semibold text-[15px] mr-2">
            Filter:{" "}
          </h5>
          <div>{renderTaskStatusFilter()}</div>
          <div>{renderTaskPriorityFilter()}</div>
        </div>
        <div className="flex items-center justify-center">
          <h5 className="text-black font-semibold text-[15px] mr-2">
            Sort By:{" "}
          </h5>
          {renderTaskDueDateFilter()}
        </div>
      </div>

      <ul className="list-none w-full">
        <div className="grid grid-cols-6 w-full gap-4 mb-4">
          <h2 className="text-black font-bold text-[20px]">Title</h2>
          <h2 className="text-black font-bold text-[20px]">Priority </h2>
          <h2 className="text-black font-bold text-[20px]">Status</h2>
          <h2 className="text-black font-bold text-[20px]">Due Date</h2>
          <h2 className="text-black font-bold text-[20px]">Created</h2>
          <h2 className="text-black font-bold text-[20px]">Assign To</h2>
        </div>
        {getAllTasksList.map((eachTask) => (
          <TaskItem key={eachTask.taskId} taskDetails={eachTask} />
        ))}
      </ul>
    </div>
  );
};

export default AllTasks;
