const cloudinary = require("../config/cloudinary");

const Lecture = require("../models/Lecture");

const Course = require("../models/Course");



const createLecture = async (req, res) => {

  try {
 console.log(req.file);
    const { title } = req.body;

    const { courseId } = req.params;


    // check course
    const course = await Course.findById(courseId);

    if (!course) {

      return res.status(404).json({
        success: false,
        message: "Course not found",
      });

    }


    // upload video
   if (!req.file) {

  return res.status(400).json({
    success: false,
    message: "Video file required",
  });

}



const result =
  await cloudinary.uploader.upload(
    req.file.path,
    {
      resource_type: "video",
      folder: "lectures",
    }
  );

    // create lecture
    const lecture = await Lecture.create({
      title,
      videoUrl: result.secure_url,
      publicId: result.public_id,
      course: courseId,
    });


    res.status(201).json({
      success: true,
      message: "Lecture uploaded successfully",
      lecture,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};




const getCourseLectures = async (req, res) => {

  try {

    const { courseId } = req.params;


    const lectures = await Lecture.find({
      course: courseId,
    });


    res.status(200).json({
      success: true,
      lectures,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};



module.exports = {
  createLecture,
  getCourseLectures,
};