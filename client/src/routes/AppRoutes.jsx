import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../page/public/Home";
import Login from "../page/auth/Login";
import Register from "../page/auth/Register";
import StudentDashboard from "../page/student/StudentDashboard";
import TeacherDashboard from "../page/teacher/TeacherDashboard";
import AdminDashboard from "../page/admin/AdminDashboard";
import PrivateRoute from "./PrivateRoute";
import RoleRoute from "./RoleRoute";




import Courses from "../page/public/Courses";
import CreateCourse from "../page/teacher/CreateCourse";
import ManageCourses from "../page/teacher/ManageCourses";
import UploadLecture from "../page/teacher/UploadLecture";

import MyCourses from "../page/student/MyCourses";
import WatchLecture from "../page/student/WatchLecture";
import ManageUsers from "../page/admin/ManageUsers";






function AppRoutes() {
  return (
   

      <Routes>
{/* PUBLIC */}
        <Route path="/" element={<Home/>} />

        <Route path="/login" element={<Login/>} />
     
<Route path="/register" element={<Register/>} />
<Route
  path="/courses"
  element={<Courses/>
  }
/>
        

      {/* STUDENT */}

      <Route
        path="/student/dashboard"
        element={
          <PrivateRoute>

            <RoleRoute
              allowedRole="student"
            >

              <StudentDashboard/>

            </RoleRoute>

          </PrivateRoute>
        }
      />

      <Route
  path="/student/my-courses"
  element={
    <PrivateRoute>

      <RoleRoute
        allowedRole="student"
      >

        <MyCourses />

      </RoleRoute>

    </PrivateRoute>
  }
/>



<Route
  path="/student/watch-lecture/:courseId"
  element={
    <PrivateRoute>

      <RoleRoute
        allowedRole="student"
      >

        <WatchLecture />

      </RoleRoute>

    </PrivateRoute>
  }
/>

    {/* TEACHER */}

      <Route
        path="/teacher/dashboard"
        element={
          <PrivateRoute>

            <RoleRoute
              allowedRole="teacher"
            >

              <TeacherDashboard/>

            </RoleRoute>

          </PrivateRoute>
        }
      />

      <Route
  path="/teacher/create-course"
  element={
    <PrivateRoute>

      <RoleRoute
        allowedRole="teacher"
      >

        <CreateCourse />

      </RoleRoute>

    </PrivateRoute>
  }
/>

<Route
  path="/teacher/manage-courses"
  element={
    <PrivateRoute>

      <RoleRoute
        allowedRole="teacher"
      >

        <ManageCourses />

      </RoleRoute>

    </PrivateRoute>
  }
/>



<Route
  path="/teacher/upload-lecture"
  element={
    <PrivateRoute>

      <RoleRoute
        allowedRole="teacher"
      >

        <UploadLecture />

      </RoleRoute>

    </PrivateRoute>
  }
/>

       {/* ADMIN */}

      <Route
        path="/admin/dashboard"
        element={
          <PrivateRoute>

            <RoleRoute
              allowedRole="admin"
            >

              <AdminDashboard/>

            </RoleRoute>

          </PrivateRoute>
        }
      />
      <Route
  path="/admin/manage-users"
  element={
    <PrivateRoute>

      <RoleRoute
        allowedRole="admin"
      >

        <ManageUsers />

      </RoleRoute>

    </PrivateRoute>
  }
/>

    </Routes>



    
  );
}

export default AppRoutes;