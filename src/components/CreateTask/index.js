import CustomInput from "../CustomInput";
import CustomButton from "../CustomButton";
import { useState, useEffect } from "react";
import AddTaskIcon from "@mui/icons-material/AddTask";
import AssignmentIcon from "@mui/icons-material/Assignment";
import CustomSelect from "../CustomSelect";
import Cookies from "js-cookie";

import "./index.css";

const CreateTask = () => {
  const [taskName, setTaskName] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskPriority, setTaskPriority] = useState("");
  const [taskStatus, setTaskStatus] = useState("")
  const [taskDueDate, setTaskDueDate] = useState("")
  const [allUsersList, setAllUsersList] = useState([])
  const [taskAssignment, setTaskAssignment] = useState("")
  const [message, setMessage] = useState();
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const jwtToken = Cookies.get("jwt_token")
  const user = JSON.parse(localStorage.getItem("user"))
  const taskCreaterId =  user?.result?.[0]?.user_id 
  // console.log("25CreateTasktaskCreaterId", taskCreaterId)
  // console.log("26CreateTasktaskAssignment", taskAssignment)

  const getAllUsersForTaskAssignment = async () => {
    const url = "http://localhost:5000/user/all_users"

    const options = {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(url, options);
    console.log("31CreateTaskResponse", response)
    if(response.ok === true){
      const data = await response.json()
      console.log("35CreateTaskData", data)
      const updatedData = data.map((eachUser) => ({
        userId: eachUser.user_id,
        name: eachUser.name,
        email: eachUser.email
      }))
      setAllUsersList(updatedData)
    }
  }

  const renderTaskNameField = () => {
    return (
      <>
        <CustomInput
          type="text"
          required
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
          placeholder="Login UI Fix"
          label="Task Name"
          icon={<AddTaskIcon sx={{ width: "15px", height: "15px" }} />}
        />
      </>
    );
  };

  const renderDescriptionField = () => {
    return (
      <>
        <CustomInput
          type="text"
          required
          value={taskDescription}
          onChange={(e) => setTaskDescription(e.target.value)}
          placeholder="Improve login page UI responsiveness "
          label="Description"
          icon={<AssignmentIcon sx={{ width: "15px", height: "15px" }} />}
        />
      </>
    );
  };

  const renderPriorityField = () => {
    const priorityOptions = [
      { value: "Low", label: "Low" },
      { value: "Medium", label: "Medium" },
      { value: "High", label: "High" },
      { value: "Urgent", label: "Urgent" },
    ];
    return (
      <>
        <CustomSelect
          label="Priority"
          required
          value={taskPriority}
          onChange={(e) => setTaskPriority(e.target.value)}
          options={priorityOptions}
        />
      </>
    );
  };


  const renderStatusField = () => {
    const statusOptions = [
      { value: "To Do", label: "To Do" },
      { value: "In Progress", label: "In Progress" },
      { value: "Review", label: "Review" },
      { value: "Completed", label: "Completed" },
    ];
    return (
      <>
        <CustomSelect
          label="Status"
          required
          value={taskStatus}
          onChange={(e) => setTaskStatus(e.target.value)}
          options={statusOptions}
        />
      </>
    );
  };

  const renderAssignToField = () => {
   
    const priorityOptions = allUsersList.map((eachUser) => ({
    label: eachUser.name,
    value: eachUser.userId
   }))

    return (
      <>
        <CustomSelect
          label="Assign To"
          required
          value={taskAssignment}
          onChange={(e) => setTaskAssignment(e.target.value)}
          options={priorityOptions}
        />
      </>
    );
  };

   const renderDueDateField = () => {
    return (
      <>
        <CustomInput
          type="date"
          required
          value={taskDueDate}
          onChange={(e) => setTaskDueDate(e.target.value)}
          label="Task Due Date"
        />
      </>
    );
  };

  const onSubmitCreateTaskForm = async (event) => {
    event.preventDefault()
    const taskDetails = [taskName, taskDescription, taskDueDate, taskPriority, taskStatus, taskAssignment]

    const url = `http://localhost:5000/task/create_task?task_creator_id=${taskCreaterId}`
    const options = {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwtToken}`,
      },
      body: JSON.stringify(taskDetails)
    }

    const response = await fetch(url, options)
    console.log("173CreateTaskresponse", response)
    if(response.ok === true){
      const successData = await response.json()
      console.log("176CreateTasksuccessData", successData);
      setSuccessMessage(successData);
      setMessage(true);
      setTaskName("")
      setTaskDescription("")
      setTaskDueDate("")
      setTaskPriority("")
      setTaskStatus("")
      setErrorMessage("")
      setTaskAssignment("")
      setErrorMessage("")
    }else if (response.ok === false) {
      const errorData = response.json();
      setErrorMessage(errorData);
      setMessage(false);
      setSuccessMessage("")
    }
  }

  useEffect(() => {
    getAllUsersForTaskAssignment()
  }, [])


  return (
    <div className="create-task-container">
      <form onSubmit={onSubmitCreateTaskForm}>
        <h1 className="text-black font-bold text-[25px] mb-5 text-center">Create Task</h1>
        <div className="w-full">{renderTaskNameField()}</div>
        <div className="w-full">{renderDescriptionField()}</div>
        <div className="w-full">{renderPriorityField()}</div>
        <div className="w-full">{renderStatusField()}</div>
        <div className="w-full">{renderAssignToField()}</div>
        <div className="w-full">{renderDueDateField()}</div>
        <p
          className={`text-base text-center mt-2 font-bold ${
            message ? "text-green-600" : "text-red-600"
          }`}
        >
          {message ? successMessage : errorMessage}
        </p>
        <div className="mt-5 text-center">
          <CustomButton type="submit">Create Task</CustomButton>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
