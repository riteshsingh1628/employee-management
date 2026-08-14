const express = require('express');

const router = express.Router();

const Employee = require('../models/Employee');


// =====================================
// GET ALL
// =====================================

router.get('/', async (req, res) => {

  try {

    const employees =
      await Employee.find()
        .sort({ createdAt: -1 });

    res.json(employees);

  } catch (error) {

    console.error(
      'GET employees error:',
      error
    );

    res.status(500).json({
      message: 'Failed to fetch employees'
    });

  }

});


// =====================================
// ADD
// =====================================

router.post('/', async (req, res) => {

  try {

    const {
      name,
      email,
      department,
      position
    } = req.body;


    if (
      !name ||
      !email ||
      !department ||
      !position
    ) {

      return res.status(400).json({
        message: 'All fields are required'
      });

    }


    const existing =
      await Employee.findOne({
        email
      });


    if (existing) {

      return res.status(409).json({
        message:
          'Employee with this email already exists'
      });

    }


    const employee =
      await Employee.create({
        name,
        email,
        department,
        position
      });


    res.status(201).json({
      message:
        'Employee added successfully',
      employee
    });

  } catch (error) {

    console.error(
      'ADD employee error:',
      error
    );

    res.status(500).json({
      message: 'Failed to add employee'
    });

  }

});


// =====================================
// UPDATE
// =====================================

router.put('/:id', async (req, res) => {

  try {

    const employee =
      await Employee.findByIdAndUpdate(

        req.params.id,

        {
          name: req.body.name,
          email: req.body.email,
          department: req.body.department,
          position: req.body.position
        },

        {
          new: true,
          runValidators: true
        }

      );


    if (!employee) {

      return res.status(404).json({
        message: 'Employee not found'
      });

    }


    res.json({
      message:
        'Employee updated successfully',
      employee
    });

  } catch (error) {

    console.error(
      'UPDATE employee error:',
      error
    );

    if (error.code === 11000) {

      return res.status(409).json({
        message:
          'Email already exists'
      });

    }


    res.status(500).json({
      message: 'Failed to update employee'
    });

  }

});


// =====================================
// DELETE
// =====================================

router.delete('/:id', async (req, res) => {

  try {

    const employee =
      await Employee.findByIdAndDelete(
        req.params.id
      );


    if (!employee) {

      return res.status(404).json({
        message: 'Employee not found'
      });

    }


    // Delete attendance records
    // belonging to employee

    const Attendance =
      require('../models/Attendance');

    await Attendance.deleteMany({
      employeeId: employee._id
    });


    // Delete leaves
    // belonging to employee

    const Leave =
      require('../models/Leave');

    await Leave.deleteMany({
      employeeId: employee._id
    });


    res.json({
      message:
        'Employee deleted successfully'
    });

  } catch (error) {

    console.error(
      'DELETE employee error:',
      error
    );

    res.status(500).json({
      message: 'Failed to delete employee'
    });

  }

});


module.exports = router;