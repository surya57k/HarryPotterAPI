const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {

    createHouse,

    getAllHouses,

    getHouseById,

    updateHouse,

    deleteHouse

} = require("../controllers/houseController");

router.post("/houses", auth, createHouse);

router.get("/houses", getAllHouses);

router.get("/houses/:id", getHouseById);

router.put("/houses/:id", auth, updateHouse);

router.delete("/houses/:id", auth, deleteHouse);

module.exports = router;