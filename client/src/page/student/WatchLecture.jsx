import {
  useEffect,
  useState,
} from "react";

import {
  useParams,
} from "react-router-dom";

import DashboardLayout from
"../../components/layout/DashboardLayout";

import {
  getLectures,
} from "../../services/lectureService";

import VideoPlayer from
"../../components/lecture/VideoPlayer";



const WatchLecture = () => {

  const { courseId } =
    useParams();

  const [lectures, setLectures] =
    useState([]);




  const fetchLectures =
    async () => {

      try {

        const data =
          await getLectures(
            courseId
          );

        setLectures(data.lectures);

      } catch (error) {

        console.log(error);

      }

    };




  useEffect(() => {

    fetchLectures();

  }, []);




  return (

    <DashboardLayout>

      <h1 className="text-4xl font-bold mb-8">

        Course Lectures

      </h1>




      <div className="space-y-10">

        {lectures.map((lecture) => (

          <div
            key={lecture._id}
            className="bg-white p-5 rounded-lg shadow"
          >

            <h2 className="text-2xl font-bold mb-5">

              {lecture.title}

            </h2>



            <VideoPlayer
              videoUrl={
                lecture.videoUrl
              }
            />

          </div>

        ))}

      </div>

    </DashboardLayout>

  );

};

export default WatchLecture;