const express = require("express");

const router = express.Router();

const protect = require("../middlewares/auth.middleware");

const authorizeRoles = require("../middlewares/role.middleware");

const upload = require("../middlewares/upload.middleware");

const {
  createLecture,
  getCourseLectures,
} = require("../controllers/lecture.controller");




// upload lecture
router.post(
  "/:courseId",
  protect,
  authorizeRoles("teacher"),
  upload.single("video"),
  createLecture
);



// get lectures
router.get(
  "/:courseId",
  protect,
  getCourseLectures
);



module.exports = router;