import Cookies from "js-cookie";
import { useState, useEffect } from "react";
import UserProfilePageItem from "./UserProfilePageItem";

const UserProfilePage = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.result?.[0]?.user_id;
  const jwtToken = Cookies.get("jwt_token");
  const [profileDetails, setProfileDetails] = useState([])

  const getProfileDetails = async () => {
    const url = `http://localhost:5000/user/profile?user_id=${userId}`

    const options = {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwtToken}`,
      },
    };
    const profileDetailsResponse = await fetch(url, options)
    console.log("22UserProfilePageResponse", profileDetailsResponse)
    if(profileDetailsResponse.ok === true){
        const profileData = await profileDetailsResponse.json()
        console.log("25UserProfilePageData", profileData)
        const updatedProfileData = profileData.map((profile) => ({
            userId: profile.user_id,
            name: profile.name,
            email: profile.email
        }))
        setProfileDetails(updatedProfileData)
    }
  }

  useEffect(() => {
    getProfileDetails()
  }, [])

  return (
    <div className="h-full w-full box-border flex flex-col items-center justify-center">
      <h1 className="text-black font-bold text-[25px] mb-7">My Profile</h1>
      <div className="w-[500px] h-fit p-6 rounded-xl shadow-lg bg-[#ffffff]">
        {profileDetails.map((profile) => (
            <UserProfilePageItem key={profile.userId} profileData={profile}/>
        ))}
      </div>
    </div>
  );
};

export default UserProfilePage;
