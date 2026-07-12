const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    image:{
        type:String,
        required:true
    },
    brand:{
        type:String,
    },
    stock:{
        type:Number
    },
    description:{
        type:String,
        required:true
        
    },
    user:{
        type:mongoose.Schema.ObjectId,
        ref: 'User'
    },
    likes:[
        {
        type:mongoose.Schema.Types.ObjectId,
        ref: 'User'
        

    }
]

})
const Product =
  mongoose.models.Product ||
  mongoose.model("Product", productSchema);

module.exports = {Product};