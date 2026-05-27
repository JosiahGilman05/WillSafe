// REMOVE BEFORE LAUNCH
const dns = require("node:dns");

dns.setServers(["1.1.1.1", "8.8.8.8"]);
dns.setDefaultResultOrder("ipv4first");
//
const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        
        console.log("MongoDB connected");
    } catch (error) {
        console.error("Database connection failed: ", error);
        process.exit(1);
    }
};

module.exports = connectDB;