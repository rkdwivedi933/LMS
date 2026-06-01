const express = require("express");

const router = express.Router();
const protect = require("../middlewares/auth.middleware");
const authorizeRoles = require("../middlewares/role.middleware");

const {
  register,
  login,
  getMe,
} = require("../controllers/auth.controller");


router.post("/register", register);
router.post("/login", login );
router.get("/me", protect, getMe);

// role based route
// Teacher Route
router.get(
  "/teacher-dashboard",
  protect,
  authorizeRoles("teacher"),
  (req, res) => {

    res.json({
      success: true,
      message: "Welcome Teacher Dashboard",
    });

  }
);

// Admin Route
router.get(
  "/admin-dashboard",
  protect,
  authorizeRoles("admin"),
  (req, res) => {

    res.json({
      success: true,
      message: "Welcome Admin Dashboard",
    });

  }
);

// Student Routes
router.get(
  "/student-dashboard",
  protect,
  authorizeRoles("student"),
  (req, res) => {

    res.json({
      success: true,
      message: "Welcome Student Dashboard",
    });

  }
);


module.exports = router;