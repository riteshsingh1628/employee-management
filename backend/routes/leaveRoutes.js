const express = require('express');

const router = express.Router();

const Leave = require('../models/Leave');


// =====================================
// GET ALL LEAVES
// =====================================

router.get('/', async (req, res) => {

  try {

    const leaves = await Leave.find()
      .sort({
        createdAt: -1
      });

    res.json(leaves);

  } catch (error) {

    console.error(
      'GET leaves error:',
      error
    );

    res.status(500).json({
      message: 'Failed to fetch leaves'
    });

  }

});


// =====================================
// ADD LEAVE
// =====================================

router.post('/', async (req, res) => {

  try {

    const {
      employeeId,
      employeeName,
      leaveType,
      startDate,
      endDate,
      reason,
      status
    } = req.body;


    // Validation

    if (
      !employeeId ||
      !employeeName ||
      !leaveType ||
      !startDate ||
      !endDate ||
      !reason
    ) {

      return res.status(400).json({
        message: 'All fields are required'
      });

    }


    const leave = await Leave.create({

      employeeId,

      employeeName,

      leaveType,

      startDate,

      endDate,

      reason,

      status: status || 'Pending'

    });


    res.status(201).json({

      message:
        'Leave request created successfully',

      leave

    });

  } catch (error) {

    console.error(
      'ADD leave error:',
      error
    );

    res.status(500).json({
      message: 'Failed to create leave'
    });

  }

});


// =====================================
// UPDATE LEAVE
// =====================================

router.put('/:id', async (req, res) => {

  try {

    const {
      employeeId,
      employeeName,
      leaveType,
      startDate,
      endDate,
      reason,
      status
    } = req.body;


    const leave =
      await Leave.findByIdAndUpdate(

        req.params.id,

        {
          employeeId,
          employeeName,
          leaveType,
          startDate,
          endDate,
          reason,
          status
        },

        {
          new: true,
          runValidators: true
        }

      );


    if (!leave) {

      return res.status(404).json({
        message: 'Leave not found'
      });

    }


    res.json({

      message:
        'Leave updated successfully',

      leave

    });

  } catch (error) {

    console.error(
      'UPDATE leave error:',
      error
    );

    res.status(500).json({
      message: 'Failed to update leave'
    });

  }

});


// =====================================
// APPROVE LEAVE
// =====================================

router.patch('/:id/approve', async (req, res) => {

  try {

    const leave =
      await Leave.findByIdAndUpdate(

        req.params.id,

        {
          status: 'Approved'
        },

        {
          new: true,
          runValidators: true
        }

      );


    if (!leave) {

      return res.status(404).json({
        message: 'Leave not found'
      });

    }


    res.json({

      message:
        'Leave approved successfully',

      leave

    });

  } catch (error) {

    console.error(
      'APPROVE leave error:',
      error
    );

    res.status(500).json({
      message: 'Failed to approve leave'
    });

  }

});


// =====================================
// REJECT LEAVE
// =====================================

router.patch('/:id/reject', async (req, res) => {

  try {

    const leave =
      await Leave.findByIdAndUpdate(

        req.params.id,

        {
          status: 'Rejected'
        },

        {
          new: true,
          runValidators: true
        }

      );


    if (!leave) {

      return res.status(404).json({
        message: 'Leave not found'
      });

    }


    res.json({

      message:
        'Leave rejected successfully',

      leave

    });

  } catch (error) {

    console.error(
      'REJECT leave error:',
      error
    );

    res.status(500).json({
      message: 'Failed to reject leave'
    });

  }

});


// =====================================
// DELETE LEAVE
// =====================================

router.delete('/:id', async (req, res) => {

  try {

    const leave =
      await Leave.findByIdAndDelete(
        req.params.id
      );


    if (!leave) {

      return res.status(404).json({
        message: 'Leave not found'
      });

    }


    res.json({

      message:
        'Leave deleted successfully',

      leave

    });

  } catch (error) {

    console.error(
      'DELETE leave error:',
      error
    );

    res.status(500).json({
      message: 'Failed to delete leave'
    });

  }

});


module.exports = router;