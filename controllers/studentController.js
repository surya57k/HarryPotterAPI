const Student = require("../models/Student");

const createStudent = async(req,res)=>{

    try{

        const student = await Student.create(req.body);

        res.status(201).json({
            message:"Student Created",
            data:student
        });

    }catch(err){

        res.status(500).json({
            message:err.message
        });

    }

}

const getAllStudents = async(req,res)=>{

    try{

        const students = await Student.find();

        res.status(200).json({
            count:students.length,
            data:students
        });

    }catch(err){

        res.status(500).json({
            message:err.message
        });

    }

}

const getStudentById = async(req,res)=>{

    try{

        const student = await Student.findById(req.params.id);

        if(!student){
            return res.status(404).json({
                message:"Student not found"
            });
        }

        res.status(200).json(student);

    }catch(err){

        res.status(500).json({
            message:err.message
        });

    }

}

const updateStudent = async(req,res)=>{

    try{

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                returnDocument: "after",
                runValidators:true
            }
        );

        if(!student){
            return res.status(404).json({
                message:"Student not found"
            });
        }

        res.status(200).json({
            message:"Student Updated",
            data:student
        });

    }catch(err){

        res.status(500).json({
            message:err.message
        });

    }

}

const deleteStudent = async(req,res)=>{

    try{

        const student = await Student.findByIdAndDelete(req.params.id);

        if(!student){
            return res.status(404).json({
                message:"Student not found"
            });
        }

        res.status(200).json({
            message:"Student Deleted"
        });

    }catch(err){

        res.status(500).json({
            message:err.message
        });

    }

}

module.exports = {
    createStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent
}