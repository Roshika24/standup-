const mongoose = require("mongoose");

const passportLocalMongoose = require("passport-local-mongoose");

const userSchema = new mongoose.Schema({
    gender: {
        type: String ,
        
    },age: {
        type: Number,
        
    },isCouple: {
        type: Boolean,
        required: true
    },
    passNumber: {
        type: Number,
        required: true
    }
} );


userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User", userSchema);