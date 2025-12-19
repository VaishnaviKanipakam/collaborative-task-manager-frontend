import { Link, useLocation } from "react-router-dom";
import CustomButton from "./CustomButton";

const SideBar = () => {
  const location = useLocation();
  const getStylesForActiveComponent = (path) => ({
    backgroundColor: location.pathname === path ? "#ffffff" : "#000000",
    color: location.pathname === path ? "#000000" : "#ffffff",
  });

  return (
    <div className="flex flex-col bg-black text-white mt-[50px]">
      <Link to="/dashboard" className="mb-4">
        <CustomButton sx={getStylesForActiveComponent("/dashboard")}>
          Dashboard
        </CustomButton>
      </Link>
      <Link to="/all_tasks" className="mb-4">
        <CustomButton sx={getStylesForActiveComponent("/all_tasks")}>
          All Tasks
        </CustomButton>
      </Link>
      <Link to="/my_tasks"  className="mb-4">
        <CustomButton sx={getStylesForActiveComponent("/my_tasks")}>
          My Tasks
        </CustomButton>
      </Link>
      <Link to="/create_task">
        <CustomButton sx={getStylesForActiveComponent("/create_task")}>
          Create Task
        </CustomButton>
      </Link>
    </div>
  );
};

export default SideBar;
