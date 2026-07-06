const House = require("../models/House");

const createHouse = async (req, res) => {

    try {

        const house = await House.create(req.body);

        res.status(201).json({
            message: "House Created",
            data: house
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

const getAllHouses = async (req, res) => {

    try {

        const houses = await House.find();

        res.status(200).json({
            count: houses.length,
            data: houses
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

const getHouseById = async (req, res) => {

    try {

        const house = await House.findById(req.params.id);

        if (!house) {
            return res.status(404).json({
                message: "House not found"
            });
        }

        res.status(200).json(house);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

const updateHouse = async (req, res) => {

    try {

        const house = await House.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!house) {
            return res.status(404).json({
                message: "House not found"
            });
        }

        res.status(200).json({
            message: "House Updated",
            data: house
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

const deleteHouse = async (req, res) => {

    try {

        const house = await House.findByIdAndDelete(req.params.id);

        if (!house) {
            return res.status(404).json({
                message: "House not found"
            });
        }

        res.status(200).json({
            message: "House Deleted"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

module.exports = {
    createHouse,
    getAllHouses,
    getHouseById,
    updateHouse,
    deleteHouse
};