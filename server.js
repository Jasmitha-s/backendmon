require('dotenv').config();

const express=require('express');
const app=express();

require('./data/mongo');

app.use(express.json());
const jwt=require('jsonwebtoken');
app.get("/profile",(req,res)=>{
    const header=req.headers.authorization;
    if(!header){
        return res.status(401).send({message:"token is missing"});
    }
    const token=header.split(" ")[1];
    try{
        const decoded=jwt.verify(token,process.env.SECRET_KEY);
        res.json({
            message:"profile data",
            user:decoded
        });
    }catch(err){
        res.status(401).send({message:"invalid token"});
    }
});
const authRoute=require('./Router/auth.route');
app.use('/auth',authRoute);

const studentRoute=require('./Router/route');
app.use('/student',studentRoute);

app.listen(5000,()=>
{
    console.log('Server is running on port http://localhost:5000');
}); 


