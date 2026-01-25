import CustomInput from "../CustomInput";
import CustomButton from "../CustomButton";
import { useState } from "react";
import { Link } from "react-router-dom";
import PermIdentityOutlinedIcon from "@mui/icons-material/PermIdentityOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import KeyOutlinedIcon from "@mui/icons-material/KeyOutlined";
import { useNavigate } from "react-router-dom";
import CircularProgress from "@mui/material/CircularProgress";

import "./index.css";

const SignupPage = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setconfirmPassword] = useState("");
  const [message, setMessage] = useState();
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const onSubmitSuccess = () => {
    navigate("/login");
  };

  const renderNameField = () => {
    return (
      <CustomInput
        label="Name"
        type="text"
        required
        value={name}
        placeholder="John Doe"
        onChange={(e) => setName(e.target.value)}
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
        value={email}
        placeholder="johndoe@emample.com"
        onChange={(e) => setEmail(e.target.value)}
        icon={<EmailOutlinedIcon sx={{ fontSize: "20px" }} />}
      />
    );
  };

  const renderPasswordField = () => {
    return (
      <CustomInput
        label="Password"
        type="password"
        required
        value={password}
        placeholder="Atleast 8 charecters"
        onChange={(e) => setPassword(e.target.value)}
        icon={<KeyOutlinedIcon sx={{ fontSize: "20px" }} />}
      />
    );
  };

  const renderConfirmPassword = () => {
    return (
      <CustomInput
        label="Confirm Password"
        type="password"
        required
        value={confirmPassword}
        placeholder="Atleast 8 charecters"
        onChange={(e) => setconfirmPassword(e.target.value)}
        icon={<KeyOutlinedIcon sx={{ fontSize: "20px" }} />}
      />
    );
  };

  const onSubmitSignupForm = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    const url =
      "https://collaborative-task-manager-backend-kai7.onrender.com/auth/signup";
    const userDetails = { name, email, password, confirmPassword };

    const options = {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userDetails),
    };

    const response = await fetch(url, options);
    if (response.ok === true) {
      const successData = response.json();
      onSubmitSuccess();
      setSuccessMessage(successData);
      setMessage(true);
      setName("");
      setEmail("");
      setPassword("");
      setconfirmPassword("");
    } else if (response.ok === false) {
      const errorData = response.json();
      setErrorMessage(errorData);
      setMessage(false);
      setIsLoading(false);
    }
  };

  const loader = () => {
    return (
      <div>
        <CircularProgress
          color="black"
          size={25}
          sx={{ color: "#ffffff", fontWeight: "bold" }}
        />
      </div>
    );
  };

  return (
    <div className="signup-page-container">
      <form
        onSubmit={onSubmitSignupForm}
        className="flex flex-col box-border items-center justify-center p-8 m-5 bg-[#ffffff] w-fit rounded-xl shadow-2xl"
      >
        <h1 className="text-[#000000] font-extrabold text-3xl mb-7">
          Create Your Account
        </h1>
        <div>{renderNameField()}</div>
        <div>{renderEmailField()}</div>
        <div>{renderPasswordField()}</div>
        <div>{renderConfirmPassword()}</div>
        <p
          className={`text-base mt-2 font-bold ${
            message ? "text-green-600" : "text-red-600"
          }`}
        >
          {message ? successMessage : errorMessage}
        </p>
        <div className="w-full">
          <CustomButton
            type="submit"
            sx={{
              color: "#ffffff",
              backgroundColor: "#000000",
              marginTop: "30px",
              width: "100%",
              padding: "10px",
              borderRadius: "10px",
              textTransform: "none",
              fontSize: "15px",
            }}
          >
            {isLoading ? loader() : "Create Account"}
          </CustomButton>
        </div>

        <p className="text-[#000000] font-georgia mt-8 text-base">
          Already have account?{" "}
          <Link to="/login">
            <span className="text-blue-600 underline font-medium">Login</span>
          </Link>
        </p>
      </form>
    </div>
  );
};

export default SignupPage;
