const mongoose = require("mongoose");

const comedySchema = new mongoose.Schema({
    comedianName: {
        type: String,
        required: true,
        trim: true
    },
    totalShows: {
        type: Number,
        required: true
    },
    
    genre: {
        type: String,
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model("Comedy", comedySchema);