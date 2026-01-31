const mongoose=require('mongoose');
mongoose.connect('mongodb+srv://krupans22bsr_db_user:krupa185@demo1.qeph3jq.mongodb.net/db')
.then(()=>
    {
        console.log('MongoDB connected');
    })
.catch((err)=>
    {
        console.log('MongoDB connection error:',err);
    });
module.exports=mongoose;