const mongoose = require('mongoose');

// הגדרת סכימה למשתמש
const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true,
    },
    userName: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        minleth:6,
        unique: true
    },
    gender:{
        type:String,
        required:true,
        enum:["male","female"]
    },
    profilpic:{
        type:String,
        default:""
    }
}, {
    timestamps: true  
});


const User = mongoose.model('User', userSchema);

module.exports = User; 
