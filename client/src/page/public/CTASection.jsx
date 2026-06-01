import {
  Link,
} from "react-router-dom";



const CTASection = () => {

  return (

    <section className="bg-black text-white py-20 text-center">

      <h2 className="text-5xl font-bold mb-5">

        Start Your Learning Journey

      </h2>



      <p className="text-gray-300 mb-8">

        Join thousands of students and
        teachers today.

      </p>



      <Link
        to="/register"
        className="bg-white text-black px-8 py-4 rounded-lg font-semibold"
      >

        Join Now

      </Link>

    </section>

  );

};

export default CTASection;