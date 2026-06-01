const CourseCard = ({
  course,
  handleEnroll,
}) => {

  return (

    <div className="bg-white p-5 rounded-lg shadow-lg">

      <h2 className="text-2xl font-bold mb-3">

        {course.title}

      </h2>



      <p className="text-gray-600 mb-4">

        {course.description}

      </p>



      <button
        onClick={() =>
          handleEnroll(course._id)
        }
        className="bg-black text-white px-5 py-2 rounded"
      >

        Enroll

      </button>

    </div>

  );

};

export default CourseCard;