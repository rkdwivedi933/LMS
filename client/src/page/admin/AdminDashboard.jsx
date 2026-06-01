import {
  useEffect,
  useState,
} from "react";

import DashboardLayout from
"../../components/layout/DashboardLayout";

import {
  getAnalytics,
} from "../../services/adminService";



const AdminDashboard = () => {

  const [analytics, setAnalytics] =
    useState({});




  const fetchAnalytics =
    async () => {

      try {

        const data =
          await getAnalytics();

        setAnalytics(
          data.analytics
        );

      } catch (error) {

        console.log(error);

      }

    };




  useEffect(() => {

    fetchAnalytics();

  }, []);




  return (

    <DashboardLayout>

      <h1 className="text-4xl font-bold mb-8">

        Admin Dashboard

      </h1>




      <div className="grid grid-cols-4 gap-5">

        <div className="bg-white p-6 rounded-lg shadow">

          <h2 className="text-2xl font-bold">

            {analytics.totalUsers}
          </h2>

          <p>Total Users</p>

        </div>




        <div className="bg-white p-6 rounded-lg shadow">

          <h2 className="text-2xl font-bold">

            {analytics.totalTeachers}
          </h2>

          <p>Total Teachers</p>

        </div>




        <div className="bg-white p-6 rounded-lg shadow">

          <h2 className="text-2xl font-bold">

            {analytics.totalStudents}
          </h2>

          <p>Total Students</p>

        </div>




        <div className="bg-white p-6 rounded-lg shadow">

          <h2 className="text-2xl font-bold">

            {analytics.totalCourses}
          </h2>

          <p>Total Courses</p>

        </div>

      </div>

    </DashboardLayout>

  );

};

export default AdminDashboard;