const mongoose = require('mongoose');

// Global connection cache (for Vercel serverless)
let isConnected = false;

const connectDB = async () => {
    if (isConnected) {
        console.log("MongoDB already connected.");
        return;
    }

    try {
        const conn = await mongoose.connect(process.env.MONGODB_URL, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });

        isConnected = conn.connections[0].readyState;
        console.log("MongoDB connected successfully.");
    } catch (error) {
        console.error("MongoDB connection error:", error);
        process.exit(1);
    }
};

module.exports = connectDB;
