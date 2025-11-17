const mongoose = require("mongoose");
const connectDB = async (uri) => {
  console.log("Entered connectDb");
  console.log("Extablishing the connection");
  try {
    await mongoose.connect(uri);
    return { success: true, message: "Successfuly Connected to DB" };
  } catch (error) {
    return { success: false, message: `${error.message}` };
  }
};
module.exports = connectDB;
