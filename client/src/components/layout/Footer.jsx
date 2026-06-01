import {
  Link,
} from "react-router-dom";

import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";



const Footer = () => {

  return (

    <footer className="bg-black text-white pt-14 pb-8 px-10">

      <div className="grid md:grid-cols-4 gap-10 border-b border-gray-700 pb-10">




        {/* LOGO */}

        <div>

          <h2 className="text-3xl font-bold mb-4">

            Teaching Studio

          </h2>



          <p className="text-gray-400 leading-7">

            Online learning platform
            for students, teachers,
            and admins.

          </p>

        </div>





        {/* QUICK LINKS */}

        <div>

          <h3 className="text-xl font-semibold mb-4">

            Quick Links

          </h3>



          <div className="flex flex-col gap-3 text-gray-400">

            <Link to="/">
              Home
            </Link>

            <Link to="/courses">
              Courses
            </Link>

            <Link to="/login">
              Login
            </Link>

            <Link to="/register">
              Register
            </Link>

          </div>

        </div>





        {/* PLATFORM */}

        <div>

          <h3 className="text-xl font-semibold mb-4">

            Platform

          </h3>



          <div className="flex flex-col gap-3 text-gray-400">

            <p>Students</p>

            <p>Teachers</p>

            <p>Admin</p>

            <p>Video Lectures</p>

          </div>

        </div>





        {/* SOCIAL */}

        <div>

          <h3 className="text-xl font-semibold mb-4">

            Follow Us

          </h3>



          <div className="flex gap-5 text-2xl">

            <a href="#">
              <FaFacebook />
            </a>



            <a href="#">
              <FaInstagram />
            </a>



            <a href="#">
              <FaLinkedin />
            </a>



            <a href="#">
              <FaGithub />
            </a>

          </div>

        </div>

      </div>





      {/* BOTTOM */}

      <div className="text-center text-gray-500 mt-8">

        © 2026 Teaching Studio.
        All rights reserved.

      </div>

    </footer>

  );

};

export default Footer;