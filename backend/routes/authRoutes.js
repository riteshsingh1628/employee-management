const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const User = require('../models/User');

const router = express.Router();


// =====================================
// AUTH ROUTES LOADED
// =====================================

console.log('AUTH ROUTES LOADED');


// =====================================
// AUTH TEST ROUTE
// =====================================

router.get('/test', (req, res) => {

  res.status(200).json({

    message: 'AUTH ROUTE IS WORKING'

  });

});


// =====================================
// SIGNUP
// =====================================

router.post('/signup', async (req, res) => {

  try {

    const {
      name,
      email,
      password
    } = req.body;


    // =====================================
    // VALIDATION
    // =====================================

    if (
      !name ||
      !email ||
      !password
    ) {

      return res.status(400).json({

        message: 'All fields are required'

      });

    }


    if (password.length < 6) {

      return res.status(400).json({

        message:
          'Password must be at least 6 characters'

      });

    }


    // =====================================
    // CHECK EXISTING USER
    // =====================================

    const existingUser =
      await User.findOne({

        email: email.toLowerCase().trim()

      });


    if (existingUser) {

      return res.status(409).json({

        message:
          'Email is already registered'

      });

    }


    // =====================================
    // HASH PASSWORD
    // =====================================

    const hashedPassword =
      await bcrypt.hash(
        password,
        10
      );


    // =====================================
    // CREATE USER
    // =====================================

    const user =
      await User.create({

        name: name.trim(),

        email:
          email.toLowerCase().trim(),

        password: hashedPassword

      });


    // =====================================
    // SIGNUP RESPONSE
    // =====================================

    res.status(201).json({

      message:
        'Signup successful',

      user: {

        id: user._id,

        name: user.name,

        email: user.email

      }

    });


  } catch (error) {

    console.error(
      'SIGNUP error:',
      error
    );

    res.status(500).json({

      message:
        'Failed to create account'

    });

  }

});


// =====================================
// LOGIN
// =====================================

router.post('/login', async (req, res) => {

  try {

    const {
      email,
      password
    } = req.body;


    // =====================================
    // VALIDATION
    // =====================================

    if (
      !email ||
      !password
    ) {

      return res.status(400).json({

        message:
          'Email and password are required'

      });

    }


    // =====================================
    // FIND USER
    // =====================================

    const user =
      await User.findOne({

        email:
          email.toLowerCase().trim()

      });


    if (!user) {

      return res.status(401).json({

        message:
          'Invalid email or password'

      });

    }


    // =====================================
    // CHECK PASSWORD
    // =====================================

    const passwordMatch =
      await bcrypt.compare(
        password,
        user.password
      );


    if (!passwordMatch) {

      return res.status(401).json({

        message:
          'Invalid email or password'

      });

    }


    // =====================================
    // CREATE JWT TOKEN
    // =====================================

    const token =
      jwt.sign(

        {
          id: user._id,
          email: user.email
        },

        process.env.JWT_SECRET ||
        'employee-management-secret',

        {
          expiresIn: '1d'
        }

      );


    // =====================================
    // LOGIN RESPONSE
    // =====================================

    res.status(200).json({

      message:
        'Login successful',

      token,

      user: {

        id: user._id,

        name: user.name,

        email: user.email

      }

    });


  } catch (error) {

    console.error(
      'LOGIN error:',
      error
    );

    res.status(500).json({

      message:
        'Login failed'

    });

  }

});


// =====================================
// EXPORT ROUTER
// =====================================

module.exports = router;