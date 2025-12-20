import CustomButton from "./CustomButton";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { useState } from "react";
import CustomInput from "./CustomInput";
import PermIdentityOutlinedIcon from "@mui/icons-material/PermIdentityOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import Cookies from "js-cookie";

const UserProfilePageItem = (props) => {
  const { profileData, getProfileDetails } = props;
  const { userId, name, email } = profileData;
  const [open, setOpen] = useState(false);
  const [updateName, setUpdateName] = useState(name);
  const [updateEmail, setUpdateEmail] = useState(email);
  // const user = JSON.parse(localStorage.getItem("user"));
  // const profileId = user?.result?.[0]?.user_id;
  const jwtToken = Cookies.get("jwt_token");

  const renderNameField = () => {
    return (
      <CustomInput
        label="Name"
        type="text"
        required
        value={updateName}
        placeholder="John Doe"
        onChange={(e) => setUpdateName(e.target.value)}
        icon={<PermIdentityOutlinedIcon sx={{ fontSize: "20px" }} />}
      />
    );
  };

  const renderEmailField = () => {
    return (
      <CustomInput
        label="Email"
        type="email"
        required
        value={updateEmail}
        placeholder="johndoe@emample.com"
        onChange={(e) => setUpdateEmail(e.target.value)}
        icon={<EmailOutlinedIcon sx={{ fontSize: "20px" }} />}
      />
    );
  };

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const onSubmitProfileUpdateForm = async (event) => {
    event.preventDefault();
    const profileDetails = { updateName, updateEmail };

    const url = `https://collaborative-task-manager-backend-kai7.onrender.com/user/update_profile?user_id=${userId}`;

    const options = {
      method: "PUT",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwtToken}`,
      },
      body: JSON.stringify(profileDetails),
    };

    const updateProfileResponse = await fetch(url, options);
    if (updateProfileResponse.ok === true) {
      const profileUpdateData = await updateProfileResponse.json();
      getProfileDetails();
    }
    handleClose();
  };

  return (
    <div className="flex flex-col items-center justify-center">
      <h4 className="font-semibold text-black text-[20px] mb-1">{name}</h4>
      <h6 className="font-semibold text-[#616161] text-[15px] mb-8">{email}</h6>
      <CustomButton onClick={handleClickOpen}>Update Profile</CustomButton>

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Update Your Profile</DialogTitle>
        <DialogContent>
          <form onSubmit={onSubmitProfileUpdateForm} id="subscription-form">
            <div>{renderNameField()}</div>
            <div>{renderEmailField()}</div>
          </form>
        </DialogContent>
        <DialogActions>
          <CustomButton onClick={handleClose}>Cancel</CustomButton>
          <CustomButton type="submit" form="subscription-form">
            Update Profile
          </CustomButton>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default UserProfilePageItem;
