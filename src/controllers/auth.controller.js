const usermodel = require('../models/user.model')
const jwt=require('jsonwebtoken');
const bcrypt=require("bcryptjs");

 

async function registercontroller(req,res) {
         const {username,password}=req.body
         const existinguser=await usermodel.findOne({
                username
          })
         if(existinguser){
                res.status(409).json({
                        Message:"username already exists"
                })
         }
        const user= await usermodel.create({
              username,password :await bcrypt.hash(password,10) 
        })
        const token=jwt.sign({
                id:user._id
        },process.env.JWT_SECRET)
        res.cookie('token',token)

        res.status(201).json({
                Message:"user crated succesfully",
                user
        })
        
}
async function logincontroller(req,res) {
        const {username,password}=req.body;
        const user=await usermodel.findOne({
                username
        })
        if(!user){
                res.status(400).json({
                        Message:"user not found"
                })
        }
        const ispasswordvalid=await bcrypt.compare(password,user.password);
        if(!ispasswordvalid){
                res.status(400).json({
                        Message:"invalid password"
                })
        }
        const token =jwt.sign({id:user._id},JWT_SECRET)
        res.cookie("token",token);
        res.status(200).json({
                Message:"user logged in succesfully",
                user:{
                        username:user.username,
                        id:user._id

                }

        })
        
 }
 module.exports={
        registercontroller,
         logincontroller
}