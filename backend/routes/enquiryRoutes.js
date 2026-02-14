const express = require('express');
const router = express.Router();
const Enquiry = require('../models/Enquiry');

// @desc    Create a new enquiry
// @route   POST /api/enquiry
// @access  Public
router.post('/', async (req, res) => {
    try {
        const { studentName, email, phone, course, message } = req.body;

        if (!studentName || !email || !phone || !course) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        const enquiry = new Enquiry({
            studentName,
            email,
            phone,
            course,
            message,
        });

        const createdEnquiry = await enquiry.save();
        res.status(201).json(createdEnquiry);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// @desc    Get all enquiries
// @route   GET /api/enquiry
// @access  Public (should be private/protected in production)
router.get('/', async (req, res) => {
    try {
        const enquiries = await Enquiry.find().sort({ createdAt: -1 });
        res.status(200).json(enquiries);
    } catch (error) {
    }
});

// @desc    Delete an enquiry
// @route   DELETE /api/enquiry/:id
// @access  Public (should be private/protected)
router.delete('/:id', async (req, res) => {
    try {
        const enquiry = await Enquiry.findById(req.params.id);
        if (!enquiry) {
            return res.status(404).json({ message: 'Enquiry not found' });
        }
        await enquiry.deleteOne();
        res.status(200).json({ message: 'Enquiry removed' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

module.exports = router;
