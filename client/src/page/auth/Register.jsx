import {
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import {
  registerUser,
} from "../../services/authService";
  import { toast }
from "react-toastify";


const Register = () => {

  const navigate = useNavigate();



  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      password: "",
      role: "student",
    });




  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });

  };




  const handleSubmit = async (
    e
  ) => {

    e.preventDefault();

    try {

      await registerUser(formData);

      // alert(
      //   "Registration Successful"
      // );
toast.success(data.message);

toast.error(
  error.response.data.message
);

      navigate("/login");

    } catch (error) {

      alert(
        error.response.data.message
      );

    }

  };




  return (

    <div className="flex justify-center items-center h-screen">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-lg w-100"
      >

        <h2 className="text-3xl font-bold mb-5 text-center">

          Register

        </h2>



        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full border p-3 mb-4 rounded"
        />



        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full border p-3 mb-4 rounded"
        />



        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full border p-3 mb-4 rounded"
        />



        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="w-full border p-3 mb-4 rounded"
        >

          <option value="student">
            Student
          </option>

          <option value="teacher">
            Teacher
          </option>

        </select>



        <button
          className="bg-black text-white w-full py-3 rounded"
        >

          Register

        </button>

      </form>

    </div>

  );

};

export default Register;