const mongoose = require('mongoose');
const attendanceSchema = new mongoose.Schema(
  {
    employeeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Employee',
      required: true
    },
    employeeName: {
      type: String,
      required: true,
      trim: true
    },
    date: {
      type: String,
      required: true
    },
    status: {
      type: String,
      enum: [
        'Present',
        'Absent',
        'Leave'
      ],
      required: true
    }
  },
  {
    timestamps: true
  }
);
module.exports = mongoose.model(
  'Attendance',
  attendanceSchema
);