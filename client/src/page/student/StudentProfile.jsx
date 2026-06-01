const StudentProfile = () => {

  const user =
    JSON.parse(
      localStorage.getItem("user")
    );



  return (

    <div className="p-10">

      <h1 className="text-4xl font-bold mb-5">

        My Profile

      </h1>



      <div className="bg-white p-6 rounded-lg shadow-lg w-[400px]">

        <h2 className="text-2xl font-bold">

          {user.name}
        </h2>



        <p className="mt-3">

          {user.email}
        </p>



        <p className="mt-3 capitalize">

          {user.role}
        </p>

      </div>

    </div>

  );

};

export default StudentProfile;