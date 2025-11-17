const mongoose = require("mongoose");
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    lastName: { type: String, required: false },
    mobile: { type: String, required: true, unique: true },
    password: { type: String, required: true },
  },
  { timestamps: true }
);
const user = mongoose.model("Tuser", userSchema, "Crendtials");
module.exports = user; //The user should not be passed as an object it should be passed directly
