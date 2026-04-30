const express = require("express");
const dotenv = require("dotenv");
const db = require("./confing/db.js")
const cors = require("cors");
const cookieParser = require('cookie-parser');
// routes
const routesUser = require("./routes/user.js")
const routesMessage = require("./routes/message.js")
const routesCnversation= require("./routes/conversation.js")

dotenv.config();
const PORT = process.env.PORT || 5000
dotenv.config();

const app = express();
app.use(cors())
app.use(cookieParser());
app.use(cors({
    origin: "http://localhost:5173", 
    methods: ["GET", "POST", "PUT", "DELETE"], 
    allowedHeaders: ["Content-Type"], 
  }))
app.use(express.json());



app.use("/api/user",routesUser)
app.use("/api/message",routesMessage)
app.use("/api/cnversation",routesCnversation)


app.listen(PORT,()=>{
    db.connectDB()
    console.log("1 2 4");
})
