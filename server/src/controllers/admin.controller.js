const User = require("../models/User");

const Course = require("../models/Course");




// all users
const getAllUsers = async (
  req,
  res
) => {

  try {

    const users =
      await User.find()
        .select("-password");


    res.status(200).json({
      success: true,
      users,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};




// delete user
const deleteUser = async (
  req,
  res
) => {

  try {

    const { id } = req.params;


    const user =
      await User.findById(id);

    if (!user) {

      return res.status(404).json({
        success: false,
        message: "User not found",
      });

    }


    await user.deleteOne();


    res.status(200).json({
      success: true,
      message:
        "User deleted successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};




// analytics
const getAnalytics = async (
  req,
  res
) => {

  try {

    const totalUsers =
      await User.countDocuments();

    const totalCourses =
      await Course.countDocuments();

    const totalTeachers =
      await User.countDocuments({
        role: "teacher",
      });

    const totalStudents =
      await User.countDocuments({
        role: "student",
      });


    res.status(200).json({
      success: true,

      analytics: {
        totalUsers,
        totalCourses,
        totalTeachers,
        totalStudents,
      },
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};




module.exports = {
  getAllUsers,
  deleteUser,
  getAnalytics,
};