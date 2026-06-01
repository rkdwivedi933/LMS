import {
  FaVideo,
  FaUserGraduate,
  FaChalkboardTeacher,
} from "react-icons/fa";



const Features = () => {

  const features = [
    {
      title: "Video Lectures",
      desc:
        "Watch high quality recorded lectures.",
      icon: <FaVideo size={40} />,
    },

    {
      title: "Expert Teachers",
      desc:
        "Learn from experienced teachers.",
      icon:
        <FaChalkboardTeacher size={40} />,
    },

    {
      title: "Student Learning",
      desc:
        "Track your learning journey.",
      icon:
        <FaUserGraduate size={40} />,
    },
  ];




  return (

    <section className="py-20 px-10 bg-gray-100">

      <h2 className="text-4xl font-bold text-center mb-12">

        Platform Features

      </h2>



      <div className="grid md:grid-cols-3 gap-8">

        {features.map((item, index) => (

          <div
            key={index}
            className="bg-white p-8 rounded-xl shadow-lg text-center"
          >

            <div className="flex justify-center mb-5">

              {item.icon}

            </div>



            <h3 className="text-2xl font-bold mb-3">

              {item.title}

            </h3>



            <p className="text-gray-600">

              {item.desc}

            </p>

          </div>

        ))}

      </div>

    </section>

  );

};

export default Features;