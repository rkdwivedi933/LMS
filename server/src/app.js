const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan")
const rateLimit = require("express-rate-limit");


const authRoutes = require("./routes/auth.routes");
const courseRoutes = require("./routes/course.routes");
const lectureRoutes = require("./routes/lecture.routes");
const errorMiddleware = require(
  "./middlewares/error.middleware"
);
const adminRoutes =
require("./routes/admin.routes");


const app = express();


// security
app.use(helmet());

// rate limit
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
  })
);


// middleware
// app.use(cors());
app.use(
  cors({
    origin: "*",
    credentials: true,
  })
);
app.use(express.json());
app.use(morgan("dev"));


// routes
app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/lectures", lectureRoutes);
app.use("/api/admin", adminRoutes);


// error middleware
app.use(errorMiddleware);

module.exports = app;