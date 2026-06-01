import {
  Link,
} from "react-router-dom";



const Sidebar = () => {

  const user =
    JSON.parse(
      localStorage.getItem("user")
    );



  return (

    <div className="w-62.5 bg-black text-white p-5">

      <h2 className="text-2xl font-bold mb-8">

        Dashboard

      </h2>




      <div className="flex flex-col gap-4">

        {/* STUDENT */}

        {user?.role === "student" && (

          <>

            <Link to="/student/dashboard">
              Dashboard
            </Link>

            <Link to="/courses">
              Courses
            </Link>

            <Link to="/student/my-courses">
              My Courses
            </Link>

           

          </>

        )}




        {/* TEACHER */}

        {user?.role === "teacher" && (

          <>

            <Link to="/teacher/dashboard">
              Dashboard
            </Link>

            <Link to="/teacher/create-course">
              Create Course
            </Link>

            <Link to="/teacher/manage-courses">
              Manage Courses
            </Link>
            <Link to="/teacher/upload-lecture">
  Upload Lecture
</Link>

          </>

        )}




        {/* ADMIN */}

        {user?.role === "admin" && (

          <>

            <Link to="/admin/dashboard">
              Dashboard
            </Link>

            <Link to="/admin/manage-users">
              Manage Users
            </Link>

          </>

        )}

      </div>

    </div>

  );

};

export default Sidebar;