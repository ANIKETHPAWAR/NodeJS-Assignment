const express=require('express')
const Task = require('./models/TaskSchema')
require('./db')
require('dotenv').config()
const app = express()
const bodyParser = require('body-parser')
app.use(bodyParser.json())
app.use(express.json())
const PORT =process.env.PORT || 3000
app.post('/tasks',async (req,res)=>{
    try{
const {title,status}=req.body;
const newTask = new Task({
    
    title:req.body.title,
    status:req.body.status 
});
const savedTask = await newTask.save();
res.status(201).json(savedTask)


}catch(err){
    res.status(400).json({error:err})
}
})

// read 

app.get('/tasks',async(req,res)=>{
    const tasks = await Task.find();
    res.json(tasks);

})

// for update

app.put('/tasks/:id',async(req,res)=>{
    try{
const updateTask= await Task.findByIdAndUpdate(req.params.id,{status:req.body.status},
    {new:true}
);
if(!updateTask) return res.status(404).json({message:'task not found'})

res.json(updateTask);



    }catch(err){
res.status(400).json({error:"Invalid id format"})
    }
})

// delete 
app.delete('/tasks/:id',async(req,res)=>{
    try{
const deletedTask = await Task.findByIdAndDelete(req.params.id);
if(!deletedTask) return res.status(404).json({message:"Task not found"})
    res.json({message:'Task deleted successfully'})
    }catch(err){
res.status(400).json({error:"Invalid"})
    }
})






app.listen(PORT,()=>{
   return console.log(`listening on port ${PORT}`)
})
