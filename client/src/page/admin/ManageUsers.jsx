import {
  useEffect,
  useState,
} from "react";

import DashboardLayout from
"../../components/layout/DashboardLayout";

import {
  getAllUsers,
  deleteUser,
} from "../../services/adminService";



const ManageUsers = () => {

  const [users, setUsers] =
    useState([]);




  const fetchUsers =
    async () => {

      try {

        const data =
          await getAllUsers();

        setUsers(data.users);

      } catch (error) {

        console.log(error);

      }

    };




  useEffect(() => {

    fetchUsers();

  }, []);




  const handleDelete =
    async (id) => {

      try {

        const data =
          await deleteUser(id);

        alert(data.message);

        fetchUsers();

      } catch (error) {

        alert(
          error.response.data.message
        );

      }

    };




  return (

    <DashboardLayout>

      <h1 className="text-4xl font-bold mb-8">

        Manage Users

      </h1>




      <div className="bg-white rounded-lg shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-black text-white">

            <tr>

              <th className="p-4">
                Name
              </th>

              <th className="p-4">
                Email
              </th>

              <th className="p-4">
                Role
              </th>

              <th className="p-4">
                Action
              </th>

            </tr>

          </thead>




          <tbody>

            {users.map((user) => (

              <tr
                key={user._id}
                className="text-center border-b"
              >

                <td className="p-4">
                  {user.name}
                </td>

                <td className="p-4">
                  {user.email}
                </td>

                <td className="p-4">
                  {user.role}
                </td>

                <td className="p-4">

                  <button
                    onClick={() =>
                      handleDelete(
                        user._id
                      )
                    }
                    className="bg-red-500 text-white px-4 py-2 rounded"
                  >

                    Delete

                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </DashboardLayout>

  );

};

export default ManageUsers;