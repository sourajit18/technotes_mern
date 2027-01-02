const User = require('../models/userModel')
const Note = require('../models/noteModel')
const asyncHandler = require('express-async-handler')
const bcrypt = require('bcrypt')
const { default: mongoose } = require('mongoose')

// @desc : GET ALL_USERS
// @route : GET /users 
// @access : Private

const getUsers = asyncHandler( async (req,res)=>{
    const users = await User.find().select('-password').lean()
    if(!users.length){
        return res.status(400).json({message : "No Users found"})
    }
    res.json(users)
})


// @desc : CREATE A NEW USER
// @route : POST /users 
// @access : Private

const createNewUser = asyncHandler( async(req,res)=>{
    
    const {username,password,roles} = req.body
    
    if(!username || typeof username !== 'string' || !password || typeof password !== 'string'){
        return res.status(400).json({message : "All fields are required"})
    }

    const duplicate = await User.findOne({username}).lean()

    if(duplicate){
        return res.status(409).json({message : "Username already exists"})
    }

    const hashed_passwd = await bcrypt.hash(password,10)

    const new_user = {
        username,
        password : hashed_passwd,
        roles
    }

    const user = await User.create(new_user)

    if(user){
        return res.status(201).json({message : `New User ${username} has been created`})
    }
    res.status(400).json({message : 'Invalid User Data Received'})
})


// @desc : UPDATE A USER
// @route : PATCH /users 
// @access : Private

const updateUser = asyncHandler( async(req,res)=>{

    const {id,username,password,roles,active} = req.body

    if( !id || !mongoose.isValidObjectId(id) || !username || typeof username != 'string'|| !roles || !Array.isArray(roles) || !roles.length || typeof active != 'boolean'){
        return res.status(401).json({message : 'Invalid Input Data'})
    }

    const user = await User.findOne({_id : id})

    if(!user){
        return res.status(401).json({message : 'User not Found'})
    }
    else{

        const trimmed_username = username.trim()
        const duplicate = await User.findOne({username:trimmed_username})

        if(duplicate && duplicate._id.toString() !== id){
            return res.status(409).json({message : 'Username already exists'})
        }
        else{
            user.username = trimmed_username
            user.roles = roles
            user.active = active

            if(password) {
                const hashed_pwd = await bcrypt.hash(password,10)
                user.password = hashed_pwd
            }

            await user.save()

            res.status(201).json({message : `User with ${user.username} has been updated`})
        }
    }

})

// @desc : DELETE A USER
// @route : DELETE /users 
// @access : Private

const deleteUser = asyncHandler( async(req,res)=>{

    const {id} = req.body

    if(!id || !mongoose.isValidObjectId(id)){
        return res.status(401).json({message: 'Invalid ID'})
    }

    const user = await User.findOne({_id : id})

    if(!user){
        return res.status(401).json({message: 'User not found'})
    }

    const note_assigned = await Note.findOne({user : id})

    if(note_assigned){
        return res.status(401).json({
            message : 'User has note(s) assigned and hence cant be deleted'
        })
    }

    await user.deleteOne()
    
    res.status(201).json({message : `User with username ${user.username} & id ${user._id} has been deleted`})

})


module.exports = { getUsers , createNewUser , deleteUser , updateUser }