// // db.js
// import mongoose from "mongoose";

// const mongoURI = "mongodb://localhost:27017/notebook";

// const connectToMongo = async () => {
//   try {
//     await mongoose.connect(mongoURI);
//     console.log("------ MongoDB Connected Successfully ------");
//   } catch (err) {
//     console.error("MongoDB Connection Error:", err.message);
//     process.exit(1);
//   }
// };

// export default connectToMongo;


const mongoose = require('mongoose');

const mongoURI = "mongodb://localhost:27017/notebook";

const connectToMongo = async () => {
    try {
        await mongoose.connect(mongoURI, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log('------ MongoDB Connected Successfully ------');
    } catch (error) {
        console.error("MongoDB Connection Error:", error);
        process.exit(1);  // Optional: Stop server if DB fails
    }
};

module.exports = connectToMongo;
