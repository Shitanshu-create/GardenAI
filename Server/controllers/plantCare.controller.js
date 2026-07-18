import { generatePlantCare } from "../services/ai.service.js";

const plantCareController = async (req, res) => {
    try {
        const { plantName, category } = req.body;

        if (!plantName) {
            return res.status(400).json({ message: "Plant name is required" });
        }

        const plantCare = await generatePlantCare({
            plantName,
            category
        });

        res.status(200).json({
            message: "Plant Care Plan Generated Successfully",
            plantCare
        })

    }
    catch (error) {
        console.error("Plant Care Error:", error);
        res.status(500).json({
            message: "Failed to generate plant care plan",
            error: error.message,
        });
    }
};

export default plantCareController;
