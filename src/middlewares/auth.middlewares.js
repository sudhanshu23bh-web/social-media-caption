const jwt=require('jsonwebtoken');
const usermodel = require('../models/user.model');
async function authmiddleware(req,res,next){
        const token=req.cookies.token;
        if(!token){
                return res.status(401).json({
                        Message:"unautherized token ,plese login first"
                })
        }
        try{
    const decoded=jwt.verify(token,process.env.JWT_SECRET)
          const user= await usermodel.findOne({
                id:decoded.id
               })
                  req.user=user
               next()
            
        }
        catch(err){
                return res.status(401).json({
                        Message:"invalid token ,plese login again"
                })
        }
}

module.exports=authmiddleware