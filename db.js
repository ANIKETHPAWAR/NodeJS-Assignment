const mongoose = require('mongoose')
require('dotenv').config();
const MongoDb_URI = process.env.MongoDb_URI
mongoose.connect(MongoDb_URI).then(()=>{
    console.log('mongoDb connected')
}).catch((err) => {
    console.error('mongoDb connection error:', err);
    // Optional: exit process or handle error as needed
})

const db = mongoose.connection;

db.on('connected',()=>{
    console.log('mongodb connected')
})

db.on('disconnected',()=>{
    console.log('mongodb disconnected')
})

db.on('error',(err)=>{
    console.error('mongodb connection error:', err)
})

module.exports = db