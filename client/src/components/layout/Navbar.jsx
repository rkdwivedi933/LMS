import { Link } from "react-router-dom";

import { useContext } from "react";

import { AuthContext } from "../../context/AuthContext";



const Navbar = () => {

  const { user, logout } =
    useContext(AuthContext);



  return (

    <nav className="bg-black text-white px-8 py-4 flex justify-between items-center sticky top-0">

      <h1 className="text-2xl font-bold">
        Teaching Studio
      </h1>



      <div className="flex gap-5 items-center">

        <Link to="/">
          Home
        </Link>



        {!user ? (

          <>

            <Link to="/login">
              Login
            </Link>

            <Link to="/register">
              Register
            </Link>

          </>

        ) : (

          <>

            <p>
              {user.name}
            </p>



            {user?.role === "student" && (
              <Link to="/student/dashboard">
                Dashboard
              </Link>
            )}



            {user?.role === "teacher" && (
              <Link to="/teacher/dashboard">
                Dashboard
              </Link>
            )}



            {user?.role === "admin" && (
              <Link to="/admin/dashboard">
                Dashboard
              </Link>
            )}



            <button
              onClick={logout}
              className="bg-red-500 px-4 py-1 rounded"
            >

              Logout

            </button>

          </>

        )}

      </div>

    </nav>

  );

};

export default Navbar;