import {
  Navigate,
} from "react-router-dom";



const RoleRoute = ({
  children,
  allowedRole,
}) => {

  const user =
    JSON.parse(
      localStorage.getItem("user")
    );



  if (
    !user ||
    user.role !== allowedRole
  ) {

    return <Navigate to="/" />;

  }



  return children;

};

export default RoleRoute;