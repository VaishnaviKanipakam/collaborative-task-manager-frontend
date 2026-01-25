import { Link } from "react-router-dom";

const MyTaskItem = (props) => {
  const { taskDetails } = props;
  const { taskId, taskTitle, taskPriority, taskStatus, taskDueDate, taskAssignedTo, taskCreater } =
    taskDetails;
  return ( 
    <Link to={`/task_detail_page/${taskId}`}>
      <li className="grid grid-cols-6 gap-6">
        <p className="text-[#494949] font-medium text-[15px]">{taskTitle}</p>
        <p className="text-[#494949] font-medium text-[15px]">{taskPriority}</p>
        <p className="text-[#494949] font-medium text-[15px]">{taskStatus}</p>
        <p className="text-[#494949] font-medium text-[15px]">{taskDueDate}</p>
        <p className="text-[#494949] font-medium text-[15px]">{taskCreater}</p>
        <p className="text-[#494949] font-medium text-[15px]">{taskAssignedTo}</p>
      </li>
      <hr className="w-full mt-4 mb-4" />
    </Link>
  );
};

export default MyTaskItem;
