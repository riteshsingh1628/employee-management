const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

const employeeRoutes = require('./routes/employeeRoutes');
const attendanceRoutes = require('./routes/attendanceRoutes');
const leaveRoutes = require('./routes/leaveRoutes');
const departmentRoutes = require('./routes/departmentRoutes');
const authRoutes = require('./routes/authRoutes');

// =====================================
// LOAD ENVIRONMENT VARIABLES
// =====================================

dotenv.config();

// =====================================
// CREATE APP
// =====================================

const app = express();

// =====================================
// MIDDLEWARE
// =====================================

app.use(
  cors({
    origin: true,
    credentials: true
  })
);

app.use(express.json());

// =====================================
// ROOT TEST ROUTE
// =====================================

app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Employee Management Backend is running!'
  });
});

// =====================================
// AUTH TEST ROUTE
// =====================================
// Keep this BEFORE authRoutes

app.get('/api/auth/test', (req, res) => {
  res.status(200).json({
    message: 'AUTH ROUTE IS WORKING'
  });
});

// =====================================
// AUTH API
// =====================================

app.use(
  '/api/auth',
  authRoutes
);

// =====================================
// EMPLOYEE API
// =====================================

app.use(
  '/api/employees',
  employeeRoutes
);

// =====================================
// ATTENDANCE API
// =====================================

app.use(
  '/api/attendance',
  attendanceRoutes
);

// =====================================
// LEAVE API
// =====================================

app.use(
  '/api/leaves',
  leaveRoutes
);

// =====================================
// DEPARTMENT API
// =====================================

app.use(
  '/api/departments',
  departmentRoutes
);

// =====================================
// 404 HANDLER
// =====================================

app.use((req, res) => {
  res.status(404).json({
    message: 'API route not found',
    path: req.originalUrl
  });
});

// =====================================
// PORT
// =====================================

const PORT = process.env.PORT || 5000;

// =====================================
// START SERVER
// =====================================

async function startServer() {
  try {

    // Connect MongoDB
    await mongoose.connect(
      process.env.MONGO_URI
    );

    console.log(
      'MongoDB Atlas connected successfully'
    );

    // Start server
    app.listen(
      PORT,
      '0.0.0.0',
      () => {

        console.log(
          `Server running on port ${PORT}`
        );

      }
    );

  } catch (error) {

    console.error(
      'MongoDB connection failed:',
      error.message
    );

    process.exit(1);
  }
}

// =====================================
// START APPLICATION
// =====================================

startServer();