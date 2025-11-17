const express = require('express');
const cors = require('cors');
//const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const path = require('path');
const connectDB = require('./config/db');
const authRoutes=require('./routes/authRoutes');
const userRoutes=require('./routes/userRoutes');
const taskRoutes=require('./routes/taskRoutes');
const reportRoutes=require('./routes/reportRoutes');



require('dotenv').config();
const app = express();

connectDB();

// Middleware
app.use(cors({
    origin: process.env.CLIENT_URL || '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization']
    
}));


//MIDDLEWARE
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/tasks', taskRoutes)
app.use('/api/reports',reportRoutes);
app.use('/uploads',express.static(path.join(__dirname,"uploads")));

// SERVER RUNING
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});