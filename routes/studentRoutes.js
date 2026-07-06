const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {

    createStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent

} = require("../controllers/studentController");

router.post("/students", auth, createStudent);

router.get("/students", getAllStudents);

router.get("/students/:id", getStudentById);

router.put("/students/:id", auth, updateStudent);

router.delete("/students/:id", auth, deleteStudent);

module.exports = router;