import API from "./api";



export const getAllUsers =
  async () => {

    const response =
      await API.get(
        "/admin/users"
      );

    return response.data;

  };



export const deleteUser =
  async (userId) => {

    const response =
      await API.delete(
        `/admin/users/${userId}`
      );

    return response.data;

  };



export const getAnalytics =
  async () => {

    const response =
      await API.get(
        "/admin/analytics"
      );

    return response.data;

  };