import {
  useContext,
  useState,
} from "react";

import {
  Link,
  Links,
  useNavigate,
} from "react-router-dom";

import {
  loginUser,
} from "../../services/authService";

import {
  AuthContext,
} from "../../context/AuthContext";
  import { toast }
from "react-toastify";



const Login = () => {

  const navigate = useNavigate();

  const {
    setUser,
    setToken,
  } = useContext(AuthContext);



  const [formData, setFormData] =
    useState({
      email: "",
      password: "",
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

      const data =
        await loginUser(formData);


      localStorage.setItem(
        "token",
        data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );


      setToken(data.token);

      setUser(data.user);


      alert("Login Successful");

    



// toast.success(data.message);

// toast.error(
//   error.response.data.message
// );


      if (data.user.role === "student") {

  navigate("/student/dashboard");

}

else if (
  data.user.role === "teacher"
) {

  navigate("/teacher/dashboard");

}

else if (
  data.user.role === "admin"
) {

  navigate("/admin/dashboard");

}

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

          Login

        </h2>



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



        <button
        
          className="bg-black text-white w-full py-3 rounded"
        >

          Login

        </button>

      </form>

    </div>

  );

};

export default Login;