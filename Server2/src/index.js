require("dotenv").config({ path: "../.env" });
const express = require("express");
const bcrypt = require("bcryptjs");
const cors = require("cors");
const mongoose = require("mongoose");
const User = require("../model/model");
const connectDB = require("../database/connect");
const app = express();
// const PORT = 5000;
app.use(cors());
app.use(express.json());
app.post("/auth/signup", async (req, res) => {
  console.log("Request recived Successfully");
  const { name, mobile, email, password } = req.body;
  if (!name || !mobile || !email || !password) {
    return res.status(400).json({ message: "Incomplete Form Data Received" });
  }
  const hashedPass = await bcrypt.hash(password, 10);
  try {
    const createUser = new User({
      name: name,
      mobile: mobile,
      email: email,
      password: hashedPass,
    });
    console.log("Created Schema User Succesfully");
    if (mongoose.connection.readyState !== 1) {
      console.error(
        "DB not connected. ReadyState:",
        mongoose.connection.readyState
      );
      return res.status(503).json({
        message: "Database not connected. Please try again later.",
        // error: "DB_NOT_CONNECTED",
      });
    } else {
      await createUser.save();
      console.log(" User Saved to DB Successfully");
    }
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "User already Exists" });
    }
    return res.status(500).json({ message: "Internal Server Error" });
  }
  return res.status(201).json("User Registered Successfully");
});
app.post("/auth/signin", async (req, res) => {
  if (mongoose.connection.readyState != 1) {
    return res.status(503).json({ message: "Error connecting with Databse" });
  }
  const { mobile, password } = req.body;
  try {
    // find retruns the array of simalar object whereas fiindone returns only one object
    if (
      /[a-z]/.test(mobile) ||
      /[A-Z]/.test(mobile) ||
      mobile.length != 10 ||
      /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(mobile)
    ) {
      return res.status(400).json({ message: "Invalid mobile number" });
    }
    const userData = await User.findOne({
      mobile: mobile,
    });
    if (!userData) {
      return res.status(400).json({ message: "Mobile Number not Found" });
    } else {
      const result = await bcrypt.compare(password, userData.password);
      if (!result) return res.status(400).json({ message: "Invalid password" });
      console.log(userData);
      console.log(result);
      return res.status(201).json("Success");
    }
  } catch (error) {
    console.log("Error: ", error.message);
  }
});
const startServerndDB = async () => {
  const connection = await connectDB(process.env.MONGODB_URI);
  if (!connection.success) {
    console.log("Failed to connect with the DB services");
  } else {
    console.log("Successful Coonection to DB");
  }
  try {
    app.listen(process.env.PORT, () => {
      console.log("The port is Succesfully lauched at 5000");
    });
  } catch (error) {
    console.log("Failed to Start Server");
  }
};
startServerndDB();
