import Cookies from "js-cookie";
import { useState, useEffect, useCallback } from "react";
import UserProfilePageItem from "./UserProfilePageItem";

const UserProfilePage = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.result?.[0]?.user_id;
  const jwtToken = Cookies.get("jwt_token");
  const [profileDetails, setProfileDetails] = useState([]);

  const getProfileDetails = useCallback(async () => {
    const url = `https://collaborative-task-manager-backend-kai7.onrender.com/user/profile?user_id=${userId}`;

    const options = {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwtToken}`,
      },
    };
    const profileDetailsResponse = await fetch(url, options);
    if (profileDetailsResponse.ok === true) {
      const profileData = await profileDetailsResponse.json();
      const updatedProfileData = profileData.map((profile) => ({
        userId: profile.user_id,
        name: profile.name,
        email: profile.email,
      }));
      setProfileDetails(updatedProfileData);
    }
  }, [userId, jwtToken]);

  useEffect(() => {
    getProfileDetails();
  }, [getProfileDetails]);

  return (
    <div className="h-full w-full box-border flex flex-col items-center justify-center">
      <h1 className="text-black font-bold text-[25px] mb-7">My Profile</h1>
      <div className="w-[500px] h-fit p-6 rounded-xl shadow-lg bg-[#ffffff]">
        {profileDetails.map((profile) => (
          <UserProfilePageItem
            key={profile.userId}
            profileData={profile}
            getProfileDetails={getProfileDetails}
          />
        ))}
      </div>
    </div>
  );
};

export default UserProfilePage;
