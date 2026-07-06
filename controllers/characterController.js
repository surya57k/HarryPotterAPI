const Character = require("../models/Character");

const createCharacter = async(req,res)=>{

    try{

        const character = await Character.create(req.body);

        res.status(201).json({
            message:"Character Created",
            data:character
        });

    }catch(err){

        res.status(500).json({
            message:err.message
        });

    }

}

const getAllCharacters = async (req, res) => {

    try {

        const { name, house, page = 1, limit = 5 } = req.query;

        let filter = {};

        if (name) {
            filter.name = {
                $regex: name,
                $options: "i"
            };
        }

        if (house) {
            filter.house = house;
        }

        const skip = (page - 1) * limit;

        const total = await Character.countDocuments(filter);

        const characters = await Character.find(filter)
            .skip(skip)
            .limit(Number(limit));

        res.status(200).json({

            totalCharacters: total,

            currentPage: Number(page),

            totalPages: Math.ceil(total / limit),

            data: characters

        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

}

const getCharacterById = async (req, res) => {
    try {

        const character = await Character.findById(req.params.id);

        if (!character) {
            return res.status(404).json({
                message: "Character not found"
            });
        }

        res.status(200).json(character);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }
};

const updateCharacter = async (req, res) => {

    try {

        const character = await Character.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!character) {
            return res.status(404).json({
                message: "Character not found"
            });
        }

        res.status(200).json({
            message: "Character Updated",
            data: character
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

const deleteCharacter = async (req, res) => {

    try {

        const character = await Character.findByIdAndDelete(req.params.id);

        if (!character) {
            return res.status(404).json({
                message: "Character not found"
            });
        }

        res.status(200).json({
            message: "Character Deleted"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

module.exports={
    createCharacter,
    getAllCharacters,
    getCharacterById,
    updateCharacter,
    deleteCharacter

}