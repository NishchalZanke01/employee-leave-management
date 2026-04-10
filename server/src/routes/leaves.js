const express = require('express');
const LeaveRequest = require('../models/LeaveRequest');
const User = require('../models/User');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/leaves
// @desc    Create a new leave request
// @access  Private (Employee)
router.post('/', protect, authorize('employee', 'admin'), async (req, res) => {
  try {
    const { leaveType, startDate, endDate, numberOfDays, reason } = req.body;

    // Validation
    if (!leaveType || !startDate || !endDate || !numberOfDays || !reason) {
      return res.status(400).json({ success: false, message: 'Please provide all required fields' });
    }

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const leaveRequest = await LeaveRequest.create({
      employeeId: req.user.id,
      employeeName: user.name,
      leaveType,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      numberOfDays,
      reason,
      status: 'pending'
    });

    res.status(201).json({ success: true, data: leaveRequest });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/leaves
// @desc    Get all leave requests (admin) or own requests (employee)
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    let leaveRequests;

    if (req.user.role === 'admin') {
      leaveRequests = await LeaveRequest.find()
        .populate('employeeId', 'name email department')
        .populate('approvedBy', 'name email')
        .sort({ createdAt: -1 });
    } else {
      leaveRequests = await LeaveRequest.find({ employeeId: req.user.id })
        .populate('approvedBy', 'name email')
        .sort({ createdAt: -1 });
    }

    res.status(200).json({ success: true, count: leaveRequests.length, data: leaveRequests });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/leaves/:id
// @desc    Get a specific leave request
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const leaveRequest = await LeaveRequest.findById(req.params.id)
      .populate('employeeId', 'name email department')
      .populate('approvedBy', 'name email');

    if (!leaveRequest) {
      return res.status(404).json({ success: false, message: 'Leave request not found' });
    }

    // Check authorization
    if (req.user.role !== 'admin' && leaveRequest.employeeId._id.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to access this leave request' });
    }

    res.status(200).json({ success: true, data: leaveRequest });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   PUT /api/leaves/:id
// @desc    Update a leave request (admin - approve/reject)
// @access  Private (Admin)
router.put('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const { status, approvalComment } = req.body;

    if (!status || !['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Please provide valid status (approved/rejected)' });
    }

    let leaveRequest = await LeaveRequest.findById(req.params.id);
    if (!leaveRequest) {
      return res.status(404).json({ success: false, message: 'Leave request not found' });
    }

    leaveRequest = await LeaveRequest.findByIdAndUpdate(
      req.params.id,
      {
        status,
        approvedBy: req.user.id,
        approvalDate: new Date(),
        approvalComment: approvalComment || null,
        updatedAt: new Date()
      },
      { new: true, runValidators: true }
    ).populate('employeeId', 'name email').populate('approvedBy', 'name email');

    res.status(200).json({ success: true, data: leaveRequest });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   DELETE /api/leaves/:id
// @desc    Delete a leave request (only pending ones by employee)
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const leaveRequest = await LeaveRequest.findById(req.params.id);

    if (!leaveRequest) {
      return res.status(404).json({ success: false, message: 'Leave request not found' });
    }

    // Check authorization
    if (req.user.role !== 'admin' && leaveRequest.employeeId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this leave request' });
    }

    // Only allow deletion of pending requests
    if (leaveRequest.status !== 'pending') {
      return res.status(400).json({ success: false, message: 'Can only delete pending leave requests' });
    }

    await LeaveRequest.findByIdAndRemove(req.params.id);

    res.status(200).json({ success: true, message: 'Leave request deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
