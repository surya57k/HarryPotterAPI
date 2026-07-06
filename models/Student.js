const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({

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

    year:{
        type:Number,
        required:true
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

module.exports = mongoose.model("Student",studentSchema);