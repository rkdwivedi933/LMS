import {
  useEffect,
  useState,
} from "react";

import DashboardLayout from
"../../components/layout/DashboardLayout";

import {
  getCourses,
} from "../../services/courseService";

import {
  
  deleteCourse,
} from "../../services/courseService";


const ManageCourses = () => {

  const [courses, setCourses] =
    useState([]);




  const fetchCourses =
    async () => {

      try {

        const data =
          await getCourses();

        setCourses(data.courses);

      } catch (error) {

        console.log(error);

      }

    };




  useEffect(() => {

    fetchCourses();

  }, []);

const handleDelete =
  async (courseId) => {

    try {

      const data =
        await deleteCourse(
          courseId
        );

      alert(data.message);

      fetchCourses();

    } catch (error) {

      alert(
        error.response.data.message
      );

    }

  };


  return (

    <DashboardLayout>

      <h1 className="text-4xl font-bold mb-8">

        Manage Courses

      </h1>



      <div className="grid grid-cols-3 gap-5">

        {courses.map((course) => (

          <div
            key={course._id}
            className="bg-white p-5 rounded-lg shadow"
          >

            <h2 className="text-2xl font-bold mb-3">

              {course.title}

            </h2>



            <p className="text-gray-600 mb-4">

              {course.description}

            </p>



            <div className="flex gap-3">

              <button
                className="bg-blue-500 text-white px-4 py-2 rounded"
              >

                Edit

              </button>



             <button
  onClick={() =>
    handleDelete(course._id)
  }
  className="bg-red-500 text-white px-4 py-2 rounded"
>

  Delete

</button>

            </div>

          </div>

        ))}

      </div>

    </DashboardLayout>

  );

};

export default ManageCourses;