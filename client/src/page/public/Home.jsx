import {
  Link,
} from "react-router-dom";
import Navbar from "../../components/layout/Navbar";
import Features from "./Features";
import PopularCourses from "./PopularCourses";
import RoleSection from "./RoleSection";
import CTASection from "./CTASection";
import Footer from "../../components/layout/Footer";




const Hero = () => {

  return (
<>
<Navbar/>
    <section className="bg-black text-white min-h-[90vh] flex items-center justify-center">

      <div className="text-center max-w-[800px] px-5">

        <h1 className="text-6xl font-bold leading-tight mb-6">

          Learn Anytime,
          Anywhere with
          Teaching Studio

        </h1>



        <p className="text-lg text-gray-300 mb-8">

          Interactive learning platform
          for students and teachers.

        </p>



        <div className="flex gap-5 justify-center">

          <Link
            to="/courses"
            className="bg-white text-black px-6 py-3 rounded-lg font-semibold"
          >

            Explore Courses

          </Link>



          <Link
            to="/register"
            className="border border-white px-6 py-3 rounded-lg"
          >

            Get Started

          </Link>

        </div>

      </div>

    </section>
    <Features/>
    <PopularCourses/>
    <RoleSection/>
    <CTASection/>
    <Footer/>
</>

  );

};

export default Hero;