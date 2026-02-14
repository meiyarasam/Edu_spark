const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema({
    studentName: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
        required: true,
    },
    course: {
        type: String,
        required: true,
    },
    message: {
        type: String,
        required: false,
    },
}, {
    timestamps: true,
});

const Enquiry = mongoose.model('Enquiry', enquirySchema);

module.exports = Enquiry;
