const express = require("express");

const router = express.Router();

const protect = require("../middlewares/auth.middleware");

const authorizeRoles = require("../middlewares/role.middleware");

const {
  createCourse,
  getAllCourses,
  updateCourse,
  deleteCourse,
  getMyCourses,
  enrollCourse,
} = require("../controllers/course.controller");




// teacher only

router.post(
  "/",
  protect,
  authorizeRoles("teacher"),
  createCourse
);



// everyone can see courses
router.get("/", getAllCourses);

// update, delete and enrollment
router.put(
  "/:id",
  protect,
  authorizeRoles("teacher"),
  updateCourse
);


router.get(
  "/my-courses",
  protect,
  authorizeRoles("student"),
  getMyCourses
);

router.delete(
  "/:id",
  protect,
  authorizeRoles("teacher"),
  deleteCourse
);



router.post(
  "/enroll/:id",
  protect,
  authorizeRoles("student"),
  enrollCourse
);



module.exports = router;