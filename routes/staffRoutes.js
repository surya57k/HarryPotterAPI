const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {

    createStaff,
    getAllStaff,
    getStaffById,
    updateStaff,
    deleteStaff

} = require("../controllers/staffController");

router.post("/staff",auth,createStaff);

router.get("/staff",getAllStaff);

router.get("/staff/:id",getStaffById);

router.put("/staff/:id",auth,updateStaff);

router.delete("/staff/:id",auth,deleteStaff);

module.exports=router;