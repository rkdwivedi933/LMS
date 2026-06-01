import {
  useEffect,
  useState,
} from "react";

import DashboardLayout from
"../../components/layout/DashboardLayout";

import API from
"../../services/api";

import {
  getCourses,
} from "../../services/courseService";



const UploadLecture = () => {

  const [title, setTitle] =
    useState("");

  const [video, setVideo] =
    useState(null);

  const [courseId, setCourseId] =
    useState("");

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




  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        const formData =
          new FormData();

        formData.append(
          "title",
          title
        );

        formData.append(
          "video",
          video
        );



        const response =
          await API.post(
            `/lectures/${courseId}`,
            formData,
            // {
            //   headers: {
            //     "Content-Type":
            //       "multipart/form-data",
            //   },
            // }
          );



        alert(
          response.data.message
        );

      } catch (error) {

        console.log(error);

        alert(
          error.response?.data?.message
        );

      }

    };




  return (

    <DashboardLayout>

      <div className="bg-white p-8 rounded-lg shadow-lg max-w-[500px]">

        <h2 className="text-3xl font-bold mb-5">

          Upload Lecture

        </h2>



        <form
          onSubmit={handleSubmit}
        >

          {/* SELECT COURSE */}

          <select
            value={courseId}
            onChange={(e) =>
              setCourseId(
                e.target.value
              )
            }
            className="w-full border p-3 mb-4 rounded"
          >

            <option value="">
              Select Course
            </option>

            {courses.map((course) => (

              <option
                key={course._id}
                value={course._id}
              >

                {course.title}

              </option>

            ))}

          </select>




          <input
            type="text"
            placeholder="Lecture Title"
            value={title}
            onChange={(e) =>
              setTitle(
                e.target.value
              )
            }
            className="w-full border p-3 mb-4 rounded"
          />




        <input
  type="file"
  accept="video/*"
  onChange={(e) =>
    setVideo(
      e.target.files[0]
    )
  }
  className="w-full border p-3 mb-4 rounded"
/>



          <button
            className="bg-black text-white px-5 py-3 rounded"
          >

            Upload Lecture

          </button>

        </form>

      </div>

    </DashboardLayout>

  );

};

export default UploadLecture;