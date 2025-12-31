const express = require('express');
const morgan = require('morgan');
const connectDB = require('./config/db');
const cors = require('cors');
require('dotenv').config();

const app = express();
connectDB(); // Database management [cite: 39]

app.use(cors());
app.use(express.json()); // Input validation readiness [cite: 27]
app.use(morgan('dev'));
// API Versioning [cite: 14]
app.use('/api/v1/auth', require('./routes/auth'));
app.use('/api/v1/tasks', require('./routes/task'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));