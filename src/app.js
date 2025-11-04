const express=require('express');
const authroutes=require('./routes/auth.routes');
const cookieparser=require('cookie-parser');
const postrouter=require('./routes/post.routes');
const app=express(); 
app.use(cookieparser());
app.use(express.json())
app.use('/api/auth',authroutes)
app.use("/api/posts",postrouter);
module.exports=app 