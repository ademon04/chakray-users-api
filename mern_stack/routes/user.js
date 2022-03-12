const express = require('express')
const router = express.Router()

const mongoose = require('mongoose')
const schema  = mongoose.Schema

const schemaUser = new schema({
    name: String,
    email: String,
    phoneNumber: String,
    userID: String
})

const ModelUser = mongoose.model('users',schemaUser)


router.get('/test', (req, res) => {
    res.end('we make the difference')
})

//add user
router.post('/adduser', (req, res) => {
    const newUser = new ModelUser({
        name: req.body.name,
        email: req.body.email,
        phoneNumber: req.body. phoneNumber,
        userID: req.body.userID
    })
    newUser.save(function(err){
        if(!err){
            res.send('user added')
        }else{
            res.send(err)
        }
    })
})

//Get all the users
router.get('/getuser', (req, res)=>{
    ModelUser.find({}, function(docs, err){
        if(!err){
            res.send(docs)
        }else{
            res.send(err)      
        }
    })
})

//Get user data
router.post('/getuserdata', (req, res)=>{
    ModelUser.find({_id:req.body._id}, function(docs, err){
        if(!err){
            res.send(docs)
        }else{
            res.send(err)      
        }
    })
})


//Update user
router.post('/updateuser', (req, res) => {
    
    ModelUser.findOneAndUpdate({_id:req.body._id},{
        name:req.body.name,
        email:req.body.email,
        phoneNumber:req.body.phoneNumber
    },(err)=>{
        if(!err){
            res.send('Update User')
        }else{
            res.send(err)      
        }
    })
})


//Delete user
router.post('/deleteuser', (req, res) => {
    
    ModelUser.findByIdAndDelete({_id:req.body._id}, (err) => {
        if(!err){
            res.send('Delete User')
        }else{
            res.send(err)      
        }
    })
})


module.exports = router