const mongoose=require('mongoose');
mongoose.connect('mongodb+srv://jasmi_22bcr_db_user:jasmi.qeph3jq.mongodb.net/db')
.then(()=>
    {
        console.log('MongoDB connected');
    })
.catch((err)=>
    {
        console.log('MongoDB connection error:',err);
    });

module.exports=mongoose;
