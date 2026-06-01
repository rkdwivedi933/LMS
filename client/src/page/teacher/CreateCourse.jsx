import {
  useState,
} from "react";

import DashboardLayout from
"../../components/layout/DashboardLayout";

import {
  createCourse,
} from "../../services/courseService";



const CreateCourse = () => {

  const [formData, setFormData] =
    useState({
      title: "",
      description: "",
    });




  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });

  };




  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        const data =
          await createCourse(
            formData
          );

        alert(data.message);

      } catch (error) {

        alert(
          error.response.data.message
        );

      }

    };




  return (

    <DashboardLayout>

      <div className="bg-white p-8 rounded-lg shadow-lg max-w-[500px]">

        <h2 className="text-3xl font-bold mb-5">

          Create Course

        </h2>



        <form
          onSubmit={handleSubmit}
        >

          <input
            type="text"
            name="title"
            placeholder="Course Title"
            value={formData.title}
            onChange={handleChange}
            className="w-full border p-3 mb-4 rounded"
          />



          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border p-3 mb-4 rounded"
          />



          <button
            className="bg-black text-white px-5 py-3 rounded"
          >

            Create Course

          </button>

        </form>

      </div>

    </DashboardLayout>

  );

};

export default CreateCourse;