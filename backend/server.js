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

app.use(cors());

app.use(express.json());


// =====================================
// TEST ROUTE
// =====================================

app.get('/', (req, res) => {

  res.json({
    message: 'Employee Management Backend is running!'
  });

});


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
// AUTH API
// =====================================

app.use(
  '/api/auth',
  authRoutes
);


// =====================================
// AUTH TEST ROUTE
// =====================================

app.get('/api/auth/test', (req, res) => {

  res.json({
    message: 'AUTH ROUTE IS WORKING'
  });

});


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

    await mongoose.connect(
      process.env.MONGO_URI
    );

    console.log(
      'MongoDB Atlas connected successfully'
    );


    // =====================================
    // RENDER / PRODUCTION SERVER
    // =====================================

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