const mongoose = require("mongoose");

const characterSchema = new mongoose.Schema({

    name:{
        type:String,
        required:true
    },

    house:{
        type:String,
        required:true,
        enum:[
            "Gryffindor",
            "Slytherin",
            "Ravenclaw",
            "Hufflepuff"
        ]
    },

    gender:{
        type:String,
        required:true
    },

    actor:{
        type:String
    },

    patronus:{
        type:String
    },

    wand:{
        type:String
    },

    image:{
        type:String
    }

},{
    timestamps:true
});

module.exports = mongoose.model("Character",characterSchema);