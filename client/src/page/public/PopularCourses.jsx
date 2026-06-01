const PopularCourses = () => {

  const courses = [
    "React Development",
    "Node.js Backend",
    "MongoDB Mastery",
  ];



  return (

    <section className="py-20 px-10">

      <h2 className="text-4xl font-bold text-center mb-12">

        Popular Courses

      </h2>



      <div className="grid md:grid-cols-3 gap-8">

        {courses.map((course, index) => (

          <div
            key={index}
            className="bg-black text-white p-8 rounded-xl"
          >

            <h3 className="text-2xl font-bold mb-3">

              {course}

            </h3>



            <p className="text-gray-300">

              Start learning with expert
              teachers.

            </p>

          </div>

        ))}

      </div>

    </section>

  );

};

export default PopularCourses;