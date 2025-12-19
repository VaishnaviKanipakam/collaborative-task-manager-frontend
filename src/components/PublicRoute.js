import Cookies from "js-cookie";
import { Navigate } from "react-router-dom";

const PublicRoute = ({children}) => {
    const jwtToken = Cookies.get("jwt_token")
    const user = JSON.parse(localStorage.getItem("user"))

    if (user && jwtToken){
        return <Navigate to="/dashboard" />
    }
  
    return children
}

export default PublicRoute
