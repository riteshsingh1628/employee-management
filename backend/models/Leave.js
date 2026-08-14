const mongoose = require('mongoose');
const leaveSchema = new mongoose.Schema(
  {
    // Employee MongoDB ID
    employeeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Employee',
      required: true
    },
    // Employee name
    employeeName: {
      type: String,
      required: true,
      trim: true
    },
    // Leave type
    leaveType: {
      type: String,
      required: true,
      trim: true
    },
    // Leave starting date
    startDate: {
      type: String,
      required: true
    },
    // Leave ending date
    endDate: {
      type: String,
      required: true
    },
    // Reason
    reason: {
      type: String,
      required: true,
      trim: true
    },
    // Leave status
    status: {
      type: String,
      enum: [
        'Pending',
        'Approved',
        'Rejected'
      ],
      default: 'Pending'
    }
  },
  {
    timestamps: true
  }
);
module.exports = mongoose.model(
  'Leave',
  leaveSchema
);