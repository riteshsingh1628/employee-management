const express = require('express');

const router = express.Router();

const Attendance =
  require('../models/Attendance');


// GET

router.get('/', async (req, res) => {

  try {

    const data =
      await Attendance.find()
        .sort({
          date: -1,
          createdAt: -1
        });

    res.json(data);

  } catch (error) {

    console.error(
      'GET attendance error:',
      error
    );

    res.status(500).json({
      message:
        'Failed to fetch attendance'
    });

  }

});


// ADD

router.post('/', async (req, res) => {

  try {

    const {
      employeeId,
      employeeName,
      date,
      status
    } = req.body;


    if (
      !employeeId ||
      !employeeName ||
      !date ||
      !status
    ) {

      return res.status(400).json({
        message:
          'All fields are required'
      });

    }


    const existing =
      await Attendance.findOne({
        employeeId,
        date
      });


    if (existing) {

      return res.status(409).json({
        message:
          'Attendance already exists for this employee on this date'
      });

    }


    const attendance =
      await Attendance.create({
        employeeId,
        employeeName,
        date,
        status
      });


    res.status(201).json({
      message:
        'Attendance added successfully',
      attendance
    });

  } catch (error) {

    console.error(
      'ADD attendance error:',
      error
    );

    res.status(500).json({
      message:
        'Failed to add attendance'
    });

  }

});


// UPDATE

router.put('/:id', async (req, res) => {

  try {

    const attendance =
      await Attendance.findByIdAndUpdate(

        req.params.id,

        {
          employeeId:
            req.body.employeeId,

          employeeName:
            req.body.employeeName,

          date:
            req.body.date,

          status:
            req.body.status
        },

        {
          new: true,
          runValidators: true
        }

      );


    if (!attendance) {

      return res.status(404).json({
        message:
          'Attendance not found'
      });

    }


    res.json({
      message:
        'Attendance updated successfully',
      attendance
    });

  } catch (error) {

    console.error(
      'UPDATE attendance error:',
      error
    );

    res.status(500).json({
      message:
        'Failed to update attendance'
    });

  }

});


// DELETE

router.delete('/:id', async (req, res) => {

  try {

    const attendance =
      await Attendance.findByIdAndDelete(
        req.params.id
      );


    if (!attendance) {

      return res.status(404).json({
        message:
          'Attendance not found'
      });

    }


    res.json({
      message:
        'Attendance deleted successfully'
    });

  } catch (error) {

    console.error(
      'DELETE attendance error:',
      error
    );

    res.status(500).json({
      message:
        'Failed to delete attendance'
    });

  }

});


module.exports = router;