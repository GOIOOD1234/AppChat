const mongoose = require('mongoose');

// הגדרת סכימה למשתמש
const conversationSchema = new mongoose.Schema({
    participants: [  {
        type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    }]
    ,
    message:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"Message",
            default:[],
        }
    ]
}, {
    timestamps: true  
});


const Conversation = mongoose.model('Conversation', conversationSchema);

module.exports = Conversation; 
