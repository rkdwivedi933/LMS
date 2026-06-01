const express = require("express");

const router = express.Router();

const protect = require("../middlewares/auth.middleware");

const authorizeRoles = require("../middlewares/role.middleware");

const {
  getAllUsers,
  deleteUser,
  getAnalytics,
} = require("../controllers/admin.controller");




// all users
router.get(
  "/users",
  protect,
  authorizeRoles("admin"),
  getAllUsers
);




// delete user
router.delete(
  "/users/:id",
  protect,
  authorizeRoles("admin"),
  deleteUser
);




// analytics
router.get(
  "/analytics",
  protect,
  authorizeRoles("admin"),
  getAnalytics
);



module.exports = router;