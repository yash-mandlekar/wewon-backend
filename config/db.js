const mongoose = require("mongoose");

const connectDB = async () => {
  try {    
    const res = await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected:", res.connection.host);
  } catch (err) {
    console.log(err);
  }
};

module.exports = connectDB();