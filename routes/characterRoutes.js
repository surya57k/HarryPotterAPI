const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
    createCharacter,
    getAllCharacters,
    getCharacterById,
    updateCharacter,
    deleteCharacter
} = require("../controllers/characterController");

router.post("/characters",auth,createCharacter);
router.get("/characters",auth,getAllCharacters);
router.get("/characters/:id",auth,getCharacterById);
router.put("/characters/:id",auth,updateCharacter);
router.delete("/characters/:id",auth,deleteCharacter);
module.exports=router;