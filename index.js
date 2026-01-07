const express = require('express')
const mongoose = require('mongoose')
const jwt = require('jsonwebtoken')
const userModel = require('./models/userSchema')
const postModel = require('./models/postSchema')
const cors = require('cors')
require("dotenv").config();

const app = express()

mongoose.connect(process.env.MONGO_URI , {
    useNewUrlParser: true,
    useUnifiedTopology: true 
} ).then(() => {
    console.log('Connected to DB');
}).catch((err) => {
    console.log(err);
})

const generateToken = (id) => {
    return jwt.sign({id} , '@2Fk!4T#9hPd$Xy78*Lq&Z0oR~a^EwUvMkJ1%' , {expiresIn : '30d'}
    )
}

// Establishing Routes

app.use(express.json())
app.use(cors())

app.get('/' , (req , res) => {
    res.send('Home Page is this')
})

app.post('/register' , async (req , res) => {
    const {username , password , email} = req.body
    const newUser = await userModel.create({username , password , email})
    
    
    
    res.json({
        id: newUser._id ,
        username : newUser.username , 
        email : newUser.email, 
        token : generateToken(newUser._id)
    })
})



app.listen(5000 , () => {
    console.log('Server is Listening');
})

// glOb5WBMPhFbCk4q