require("dotenv").config({ path: "../.env" });
const express = require("express");
const cors = require("cors");
const ConnectDB = require("../database/connect");
const user = require("../model/model");
const app = express();
app.use(cors());
app.use(express.json());
const PORT = 5000;
// console.log(process.env.MONGODB_URI);
app.post("/auth/signup", async (req, res) => {
  try {
    const { firstName, lastName, mobile, password, confirmPassword } = req.body;
    console.log("Received the signup data");
    console.log("Received Data: ", {
      name: firstName + " " + lastName,
      mobile: mobile,
      password: password,
    });
    if (!firstName || !password || !confirmPassword || !mobile) {
      //Just add the last name required message and just see how the request get denied
      console.log("Active 1");
      return res.status(400).json({ message: "Missing Form Data" });
    }
    if (password != confirmPassword) {
      console.log("Active 2");
      return res.status(400).json({ message: "Password Mismatch" });
    }
    const newUser = new user({
      name: firstName,
      lastName: lastName,
      mobile: mobile,
      password: password,
    });
    console.log("New User Created");
    // THIS LINE generates 11000 error if mobile exists
    const SavedUser = await newUser.save();
    console.log("I am the saved User", SavedUser);
    res.status(201).json({
      message: "Signup Successful",
      user: {
        id: SavedUser.id,
        name: SavedUser.name,
      },
    });
  } catch (error) {
    console.log(
      "Error might be due to false Derefrencing or Db is not able to save the userDetails"
    );
    console.log("SignUp Error");
    if (error.code === 11000) {
      return res.status(409).json({ message: "Mobile Number Already Exists" });
    } //1100 Mongo Duplicate Key Error
    return res.status(500).json({ message: "Internal Server Error" });
    //Be on the save side add the return statememt before the notmal res.stus to avoid the crash .The crash might not be visible in the terminal but might end up showing in logs
  }
});
const startServerDBConnect = async () => {
  try {
    console.log("Initiating the connect process");
    await ConnectDB(process.env.MONGODB_URI);
    console.log("Await CLeared");
    app.listen(PORT, () => {
      console.log(`Successfully Connected to ${PORT}`);
      console.log(`Port Running at: https://localhost:${PORT}`);
    });
  } catch (error) {
    console.log("Error Starting server and connecting to DB");
  }
};
startServerDBConnect();
