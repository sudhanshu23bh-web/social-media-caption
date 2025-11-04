const postmodel=require("../models/post.model");
const generateCaption = require("../service/ai.service");
async function createPostController(req,res){
        const file=req.file;
        console.log("file recived:",file);

const base64Image=new Buffer.from(file.buffer).toString('base64');
const caption =await generateCaption(base64Image);
console.log("generated caption:",caption);
}
module.exports={
        createPostController
}