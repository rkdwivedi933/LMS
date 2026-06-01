const RoleSection = () => {

  return (

    <section className="py-20 px-10 bg-gray-100">

      <h2 className="text-4xl font-bold text-center mb-12">

        Who Can Use This Platform?

      </h2>



      <div className="grid md:grid-cols-3 gap-8">

        <div className="bg-white p-8 rounded-xl shadow-lg">

          <h3 className="text-2xl font-bold mb-3">

            Students

          </h3>

          <p>
            Learn courses and watch
            lectures.
          </p>

        </div>



        <div className="bg-white p-8 rounded-xl shadow-lg">

          <h3 className="text-2xl font-bold mb-3">

            Teachers

          </h3>

          <p>
            Create courses and upload
            lectures.
          </p>

        </div>



        <div className="bg-white p-8 rounded-xl shadow-lg">

          <h3 className="text-2xl font-bold mb-3">

            Admin

          </h3>

          <p>
            Manage platform users and
            content.
          </p>

        </div>

      </div>

    </section>

  );

};

export default RoleSection;