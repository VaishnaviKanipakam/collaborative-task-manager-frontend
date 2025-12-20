import TaskAltIcon from "@mui/icons-material/TaskAlt";
import { Link } from "react-router-dom";
import Avatar from "@mui/material/Avatar";
import CustomButton from "./CustomButton";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const name = user?.result?.[0]?.name || "U";

  const onClickLogoutButton = () => {
    Cookies.remove("jwt_token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="h-[80px] w-[100%] z-auto fixed top-0 left-0 flex flex-row items-center justify-between p-[24px] box-border bg-black  text-white">
      <TaskAltIcon sx={{ width: "40px", height: "40px", color: "#ffffff" }} />
      <div className="flex flex-row items-center justify-between w-[200px]">
        <Link to="/dashboard" className="no-underline">
          <li className="text-white font-semibold text-base list-none">
            Dashboard
          </li>
        </Link>
        <Link to="/all_tasks" className="no-underline">
          <li className="text-white font-semibold text-base list-none">
            Tasks
          </li>
        </Link>
      </div>
      <div className="flex flex-row items-center justify-between w-[120px]">
        <Link to="/profile">
          <Avatar sx={{ backgroundColor: "#ffffff", color: "#000000" }}>
            {name[0].toUpperCase()}
          </Avatar>
        </Link>
        <CustomButton onClick={onClickLogoutButton}>Logout</CustomButton>
      </div>
    </div>
  );
};

export default Header;
