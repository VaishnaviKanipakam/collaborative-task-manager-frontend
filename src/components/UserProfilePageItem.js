import CustomButton from "./CustomButton"

const UserProfilePageItem = (props) => {
    const {profileData} = props 
    const {userId, name, email} = profileData
  return (
    <div className='flex flex-col items-center justify-center'>
        <h4 className="font-semibold text-black text-[20px] mb-1">{name}</h4>
        <h6 className="font-semibold text-[#616161] text-[15px] mb-8">{email}</h6>
        <CustomButton>Update Profile</CustomButton>
    </div>
  )
}

export default UserProfilePageItem
