const express = require("express");
const connectDb = require("./config/dbconnection");
const cors = require("cors");
const passport = require("./utils/passport");
const userRoutes = require("./routes/user-routes");
const vehicleRoutes = require("./routes/vehicle-routes");
const bookingRoutes = require("./routes/booking-routes");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.use(passport.initialize());

app.use("/users", userRoutes);
app.use("/vehicle", vehicleRoutes);
app.use("/booking", bookingRoutes);

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET,POST,DELETE,PUT,PATCH,OPTIONS"
  );
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type,Authorization,token"
  );
  next();
});

//connect to the database
connectDb();

// Catch-all handler for undefined routes
app.use((req, res, next) => {
  res.status(404).json({
    error: "Not Found",
    message: `Cannot find this  ${req.originalUrl} route`,
  });
});

module.exports = app;
