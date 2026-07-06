const mongoose = require("mongoose");

const houseSchema = new mongoose.Schema({

    name:{
        type:String,
        required:true,
        unique:true
    },

    founder:{
        type:String,
        required:true
    },

    mascot:{
        type:String,
        required:true
    },

    colors:{
        type:[String],
        required:true
    },

    ghost:{
        type:String
    }

},{
    timestamps:true
});

module.exports = mongoose.model("House", houseSchema);