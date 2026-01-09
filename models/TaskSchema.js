const mongoose = require('mongoose')

const TaskSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,

    },
    status:{
     type:String,
     default:'pending'
    }
})

const Task = mongoose.model('Task',TaskSchema);
module.exports = Task;