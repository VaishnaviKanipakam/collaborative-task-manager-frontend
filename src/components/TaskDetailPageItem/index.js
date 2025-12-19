import CustomButton from "../CustomButton";
import CustomInput from "../CustomInput";
import CustomSelect from "../CustomSelect";
import { useState, useEffect } from "react";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

const TaskDetailPageItem = (props) => {
  const { taskDetails, getSingleTaskDetails } = props;
  const {
    taskId,
    taskTitle,
    assignedToId,
    creatorId,
    assignedTo,
    taskDescription,
    status,
    priority,
    dueDate,
  } = taskDetails;
  const [open, setOpen] = useState(false);
  const [taskPriority, setTaskPriority] = useState(priority);
  const [taskStatus, setTaskStatus] = useState(status);
  const [taskDueDate, setTaskDueDate] = useState(dueDate);
  const [taskAssignment, setTaskAssignment] = useState(assignedToId || "");
  const [allUsersList, setAllUsersList] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));
  const loginUserId = user?.result?.[0]?.user_id;
  const jwtToken = Cookies.get("jwt_token");
  const navigate = useNavigate()

  console.log("6TaskDetailPageItemloginUserId", loginUserId);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const getAllUsersForTaskAssignment = async () => {
    const url = "http://localhost:5000/auth/all_users";

    const options = {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwtToken}`,
      },
    };
    const response = await fetch(url, options);
    console.log("31CreateTaskResponse", response);
    if (response.ok === true) {
      const data = await response.json();
      console.log("35CreateTaskData", data);
      const updatedData = data.map((eachUser) => ({
        userId: eachUser.user_id,
        name: eachUser.name,
        email: eachUser.email,
      }));
      setAllUsersList(updatedData);
    }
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
      value: eachUser.userId,
    }));

    return (
      <>
        <CustomSelect
          label="Assigned To"
          required
          value={Number(taskAssignment) || ""}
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

  const onSumitTaskUpdateForm = async (event) => {
    event.preventDefault();

    const url = `http://localhost:5000/task/update_task?task_id=${taskId}`
    const updateTaskDetails = {taskPriority, taskStatus, taskAssignment, taskDueDate}

    const options = {
        method: "PUT",
        headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwtToken}`,
      },
      body: JSON.stringify(updateTaskDetails)
    }

    const taskUpdateResponse = await fetch(url, options)
    console.log("159taskUpdateResponse", taskUpdateResponse)
    if (taskUpdateResponse.ok === true){
        getSingleTaskDetails()
    }

    // const formData = new FormData(event.currentTarget);
    // const formJson = Object.fromEntries(formData.entries());
    // const email = formJson.email;
    // console.log(email);
    handleClose();
  };

  const onClickDeleteTaskButton = async () => {
    const url = `http://localhost:5000/task/delete_task?task_id=${taskId}`

    const options = {
        method: "DELETE",
        headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const deleteTaskResponse = await fetch(url, options);
    console.log("183deleteTaskResponse", deleteTaskResponse)
    if(deleteTaskResponse.ok === true){
        navigate("/my_tasks")
    }
  }

useEffect(() => {
    getAllUsersForTaskAssignment()
}, [])

  useEffect(() => {
    if(assignedToId && allUsersList.length > 0){
        setTaskAssignment(assignedToId)
    }
  }, [allUsersList, assignedToId])

  return (
    <li>
      <h4 className="font-semibold text-black text-[20px]">{taskTitle}</h4>
      <hr className="border border-dashed border-[#616161] w-full mt-3 mb-3" />
      <p className="font-semibold text-[#616161] text-[15px] mb-1">
        Description:
      </p>
      <p className="font-semibold text-[#303030] text-[15px]">
        {taskDescription}
      </p>
      <hr className="border border-dashed border-[#616161] w-full mt-3 mb-3" />
      <h6 className="font-semibold text-[#616161] text-[15px] mb-3">
        Status: <span className="text-[#303030]">{status}</span>
      </h6>
      <h6 className="font-semibold text-[#616161] text-[15px] mb-3">
        Priority: <span className="text-[#303030]">{priority}</span>
      </h6>
      <h6 className="font-semibold text-[#616161] text-[15px] mb-3">
        Assigned : <span className="text-[#303030]">{assignedTo}</span>
      </h6>

      {(creatorId === loginUserId || assignedToId === loginUserId) ? ( 
        <>
          <h6 className="font-semibold text-[#616161] text-[15px] mb-3">
            Due Date : <span className="text-[#303030]">{dueDate}</span>
          </h6>
          <hr className="border border-dashed border-[#616161] w-full mt-3 mb-6" />
          <div className="w-full text-center">
            <CustomButton onClick={handleClickOpen}>Update Task</CustomButton>
            <CustomButton onClick={onClickDeleteTaskButton} sx={{ marginLeft: "10px" }}>Delete Task</CustomButton>
          </div>

          <Dialog open={open} onClose={handleClose}>
            <DialogTitle>Update Task Details</DialogTitle>
            <DialogContent>
              <form onSubmit={onSumitTaskUpdateForm} id="subscription-form">
                <div className="w-full">{renderPriorityField()}</div>
                <div className="w-full">{renderStatusField()}</div>
                <div className="w-full">{renderAssignToField()}</div>
                <div className="w-full">{renderDueDateField()}</div>
              </form>
            </DialogContent>
            <DialogActions>
              <CustomButton onClick={handleClose}>Cancel</CustomButton>
              <CustomButton type="submit" form="subscription-form">
                Update Task
              </CustomButton>
            </DialogActions>
          </Dialog>
        </>
      ) : null}
    </li>
  );
};

export default TaskDetailPageItem;
