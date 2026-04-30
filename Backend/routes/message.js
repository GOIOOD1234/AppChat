const express = require("express");
const router = express.Router();
const Message = require("../models/message");
const token = require("../utils/generateToken")
const  Conversation =  require("../models/conversation")


router.post("/send/:id",token.protectRoute,async(req,res)=>{
    try{
        //הID שאנחנו רוצים לשלוח אליו ואנחנו מוחבריםן ממני שאנחנו שולחים
        const { id:receiverId } = req.params; // מחרוזת (String)
        const { message } = req.body; 
        
        // 💡 התיקון הקריטי: המרת ה-ObjectId למחרוזת
        const senderId = req.user._id.toString(); // <--- הוסף .toString()
        
        // עכשיו [senderId, receiverId] הוא מערך של שתי מחרוזות תקינות

        // 1. חיפוש השיחה
        let conversation = await Conversation.findOne({
            participants:{
                $all:[senderId,receiverId]
            }
        })

        if(!conversation){
            // 2. יצירת שיחה חדשה
            conversation = await Conversation.create({
                participants:[senderId,receiverId]
            })
        }

        // 3. יצירת ההודעה
        // הערה: כאן ניתן להשאיר את המזהים כמחרוזות או אובייקטים, Mongoose תדע לטפל בזה,
        // אבל עקביות היא הדבר החשוב.
        const newMessage = new Message({
            senderId: senderId,
            receiverId: receiverId,
            message: message,
            // 💡 כדאי לשמור את ההודעה (newMessage) לפני שמשתמשים בה
        });
        await newMessage.save(); // שמירה בפועל של ההודעה
        
        // 4. עדכון השיחה
        // conversation.message.push(newMessage._id) 
        // 💡 שינוי קטן: השימוש הנכון הוא conversation.messages או conversation.messageIds (תלוי במודל שלך)
        // אם שם המאפיין במודל הוא message, השתמש בו:
        conversation.message.push(newMessage._id);
        
        // שמירת השיחה המעודכנת
        await conversation.save(); 
        
        res.status(201).json(newMessage)
    }catch(error){
        console.log("error "+ error.message)
        res.status(500).json({message:error.message})
    }
})



// router.post("/send/:id",token.protectRoute,async(req,res)=>{
//     try{
//         const { id:receiverId } = req.params;
//         const { message } = req.body; 
//         const senderId = req.user._id.toString();
//         let conversation = await Conversation.findOne({
//             participants:{
//                 $all:[senderId,receiverId]
//             }
//         })

//         if(!conversation){
//             conversation = await Conversation.create({
//                   participants:[senderId,receiverId]
//             })
//         }

//         const newMessage = new Message({
//             senderId:senderId,
//             receiverId:receiverId,
//             message:message
//         })

//         if(newMessage){
//             conversation.message.push(newMessage._id)
//         }
        
//         res.status(201).json(newMessage)
//     }catch(error){
//         console.log("error "+ error.message)
//         res.status(500).json({message:error.message})
//     }
// })















module.exports = router;
