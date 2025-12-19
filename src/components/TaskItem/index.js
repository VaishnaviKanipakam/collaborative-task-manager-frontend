import { Link } from "react-router-dom";

import "./index.css";

const TaskItem = (props) => {
  const { taskDetails } = props;
  const { taskId, taskTitle, taskPriority, taskStatus, taskDueDate } =
    taskDetails;
  return (
    <Link to={`/task_detail_page/${taskId}`}>
      <li className="task-item-container">
        <p className="text-[#494949] font-medium text-[15px]">{taskTitle}</p>
        <p className="text-[#494949] font-medium text-[15px]">{taskPriority}</p>
        <p className="text-[#494949] font-medium text-[15px]">{taskStatus}</p>
        <p className="text-[#494949] font-medium text-[15px]">{taskDueDate}</p>
      </li>
      <hr className="w-full mt-4 mb-4" />
    </Link>
  );
};

export default TaskItem;
