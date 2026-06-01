import {
  useEffect,
  useState,
} from "react";

import CourseCard from
"../../components/course/CourseCard";

import {
  getCourses,
  enrollCourse,
} from "../../services/courseService";



const Courses = () => {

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




  const handleEnroll =
    async (courseId) => {

      try {

        const data =
          await enrollCourse(
            courseId
          );

        alert(data.message);

      } catch (error) {

        alert(
          error.response.data.message
        );

      }

    };




  return (

    <div className="p-10">

      <h1 className="text-4xl font-bold mb-8">

        Courses

      </h1>



      <div className="grid grid-cols-3 gap-6">

        {courses.map((course) => (

          <CourseCard
            key={course._id}
            course={course}
            handleEnroll={
              handleEnroll
            }
          />

        ))}

      </div>

    </div>

  );

};

export default Courses;