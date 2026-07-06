const Staff = require("../models/Staff");

const createStaff = async(req,res)=>{

    try{

        const staff = await Staff.create(req.body);

        res.status(201).json({
            message:"Staff Created",
            data:staff
        });

    }catch(err){

        res.status(500).json({
            message:err.message
        });

    }

}

const getAllStaff = async(req,res)=>{

    try{

        const staff = await Staff.find();

        res.status(200).json({
            count:staff.length,
            data:staff
        });

    }catch(err){

        res.status(500).json({
            message:err.message
        });

    }

}

const getStaffById = async(req,res)=>{

    try{

        const staff = await Staff.findById(req.params.id);

        if(!staff){
            return res.status(404).json({
                message:"Staff not found"
            });
        }

        res.status(200).json(staff);

    }catch(err){

        res.status(500).json({
            message:err.message
        });

    }

}

const updateStaff = async(req,res)=>{

    try{

        const staff = await Staff.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                returnDocument: "after",
                runValidators:true
            }
        );

        if(!staff){
            return res.status(404).json({
                message:"Staff not found"
            });
        }

        res.status(200).json({
            message:"Staff Updated",
            data:staff
        });

    }catch(err){

        res.status(500).json({
            message:err.message
        });

    }

}

const deleteStaff = async(req,res)=>{

    try{

        const staff = await Staff.findByIdAndDelete(req.params.id);

        if(!staff){
            return res.status(404).json({
                message:"Staff not found"
            });
        }

        res.status(200).json({
            message:"Staff Deleted"
        });

    }catch(err){

        res.status(500).json({
            message:err.message
        });

    }

}

module.exports={
    createStaff,
    getAllStaff,
    getStaffById,
    updateStaff,
    deleteStaff
}