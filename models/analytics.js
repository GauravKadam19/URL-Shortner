const mongoose = require("mongoose");

const analyticsSchema = mongoose.Schema({
    url: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "url", required: true
    },
    ip: { 
        type: String
    },
    country: { 
        type: String 
    },
    city: {
        type: String 
    },
    deviceType: { 
        type: String 
    },
    browser: {
        type: String 
    },
    os: {
        type: String 
    },
}, { timestamps: true });

module.exports = mongoose.model("analytics", analyticsSchema);