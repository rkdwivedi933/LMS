import API from "./api";



export const getCourses =
  async () => {

    const response =
      await API.get("/courses");

    return response.data;

  };

  export const getMyCourses =
  async () => {

    const response =
      await API.get(
        "/courses/my-courses"
      );

    return response.data;

  };


export const createCourse =
  async (courseData) => {

    const response =
      await API.post(
        "/courses",
        courseData
      );

    return response.data;

  };



export const enrollCourse =
  async (courseId) => {

    const response =
      await API.post(
        `/courses/enroll/${courseId}`
      );

    return response.data;

  };

  export const deleteCourse =
  async (courseId) => {

    const response =
      await API.delete(
        `/courses/${courseId}`
      );

    return response.data;

  };