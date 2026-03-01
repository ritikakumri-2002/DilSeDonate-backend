import Ngo from "../models/Ngo.js";

export const createNgo = async (req, res) => {
    try{
        const { name,email,phone,address,category,description}= req.body;

        if (!name || !email || !phone || !address || !category) {
            return res.status(400).json({ message: "All required fields must be provided"});

        }

        const existingNgo = await Ngo.findOne({ email });
        if (existingNgo) {
            return res.status(400).json({ message: "NGO already exists"});

        }
        const ngo = await Ngo.create({ name, email, phone, category, description });
        res.status(201).json({ message: "NGO created successfully", ngo });

    }catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error"});

    }
};

export const getAllNgos = async (req, res) => {
    try{
        const ngos = await Ngo.find();
        res.status(200).json(ngos);
    }catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};