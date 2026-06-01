import API from "./api";



export const getLectures =
  async (courseId) => {

    const response =
      await API.get(
        `/lectures/${courseId}`
      );

    return response.data;

  };