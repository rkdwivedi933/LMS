const User = require("../models/User");

const bcrypt = require("bcryptjs");

const generateToken = require("../utils/generateToken");


// for register
const register = async (req, res) => {

  try {

    const { name, email, password, role } = req.body;


    // check user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {

      return res.status(400).json({
        success: false,
        message: "User already exists",
      });

    }


    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);


    // create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
    });


    // generate token
    const token = generateToken(user._id);


    res.status(201).json({
      success: true,
      message: "User registered successfully",
      token,
      user,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};


// for login
const login = async (req, res) => {

  try {

    const { email, password } = req.body;


    // check user
    const user = await User.findOne({ email });

    if (!user) {

      return res.status(400).json({
        success: false,
        message: "Invalid email or password",
      });

    }


    // compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {

      return res.status(400).json({
        success: false,
        message: "Invalid email or password",
      });

    }


    // token
    const token = generateToken(user._id);


    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

//for protected route eska kaam hai login huye user ki email or password cheak krna shi hai ki nhi

const getMe = async (req, res) => {

  res.status(200).json({
    success: true,
    user: req.user,
  });

};

module.exports = {
  register,login,getMe,
};