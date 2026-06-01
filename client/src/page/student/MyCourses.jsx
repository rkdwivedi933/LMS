import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import DashboardLayout from
"../../components/layout/DashboardLayout";

import {
  getMyCourses,
} from "../../services/courseService";



const MyCourses = () => {

  const [courses, setCourses] =
    useState([]);

  const navigate = useNavigate();




  const fetchMyCourses =
    async () => {

      try {

        const data =
          await getMyCourses();

        setCourses(data.courses);

      } catch (error) {

        console.log(error);

      }

    };




  useEffect(() => {

    fetchMyCourses();

  }, []);




  return (

    <DashboardLayout>

      <h1 className="text-4xl font-bold mb-8">

        My Courses

      </h1>



      <div className="grid grid-cols-3 gap-5">

        {courses.map((course) => (

          <div
            key={course._id}
            onClick={() =>
              navigate(
                `/student/watch-lecture/${course._id}`
              )
            }
            className="bg-white p-5 rounded-lg shadow cursor-pointer hover:scale-105 transition"
          >

            <h2 className="text-2xl font-bold mb-3">

              {course.title}

            </h2>



            <p className="text-gray-600">

              {course.description}

            </p>

          </div>

        ))}

      </div>

    </DashboardLayout>

  );

};

export default MyCourses;