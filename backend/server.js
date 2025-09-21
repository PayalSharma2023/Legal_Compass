require('dotenv').config();
const express = require('express');
const DbConnect = require('./config/db');

const app = express();
app.use(express.json());

//routes
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

DbConnect().then(() => {
    app.listen(process.env.PORT, () => {
        console.log(`Server running on port ${process.env.PORT}`);
    });
}).catch((err) => {
    console.error('Database connection error:', err);
});

