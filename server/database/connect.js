const mongoose = require("mongoose");
const ConnectDB = (uri) => {
  console.log("Successfuly Entered ConnectDB");
  console.log("Establishing  the connection to DB...");
  return mongoose
    .connect(uri)
    .then("Successfully Connected")
    .catch("Error in connecting to DB: Source{connect.db}");
};
module.exports = ConnectDB;
