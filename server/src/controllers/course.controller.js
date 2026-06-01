const Course = require("../models/Course");



const createCourse = async (req, res) => {

  try {

    const { title, description } = req.body;


    const course = await Course.create({
      title,
      description,
      createdBy: req.user._id,
    });


    res.status(201).json({
      success: true,
      message: "Course created successfully",
      course,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};




const getAllCourses = async (req, res) => {

  try {

    const courses = await Course.find()
      .populate("createdBy", "name email role");


    res.status(200).json({
      success: true,
      courses,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

// getmycourses

const getMyCourses = async (
  req,
  res
) => {

  try {

    const courses =
      await Course.find({
        students: req.user._id,
      });




    res.status(200).json({
      success: true,
      courses,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

// update course


const updateCourse = async (req, res) => {

  try {

    const { id } = req.params;

    const { title, description } = req.body;


    const course = await Course.findById(id);

    if (!course) {

      return res.status(404).json({
        success: false,
        message: "Course not found",
      });

    }


    // only owner teacher
    if (
      course.createdBy.toString() !== req.user._id.toString()
    ) {

      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });

    }


    course.title = title || course.title;

    course.description =
      description || course.description;


    await course.save();


    res.status(200).json({
      success: true,
      message: "Course updated successfully",
      course,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

// delete course api
const deleteCourse = async (req, res) => {

  try {

    const { id } = req.params;


    const course = await Course.findById(id);

    if (!course) {

      return res.status(404).json({
        success: false,
        message: "Course not found",
      });

    }



    // only owner
    if (
      course.createdBy.toString() !== req.user._id.toString()
    ) {

      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });

    }


    await course.deleteOne();


    res.status(200).json({
      success: true,
      message: "Course deleted successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

// student enrollment api

const enrollCourse = async (req, res) => {

  try {

    const { id } = req.params;


    const course = await Course.findById(id);

    if (!course) {

      return res.status(404).json({
        success: false,
        message: "Course not found",
      });

    }


    // already enrolled
    if (
      course.students.includes(req.user._id)
    ) {

      return res.status(400).json({
        success: false,
        message: "Already enrolled",
      });

    }


    course.students.push(req.user._id);

    await course.save();


    res.status(200).json({
      success: true,
      message: "Enrollment successful",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

module.exports = {
  createCourse,
  getAllCourses,
  getMyCourses,
  updateCourse,
  deleteCourse,
  enrollCourse,
};