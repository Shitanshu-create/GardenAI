import Ai_Report_Model from "../models/garden.model.js";
import generatePlantReport from "../services/ai.service.js";


const generatePlantReportController = async (req, res) => {
    try {
        const { userLocation } = req.body;

        if (!userLocation) {
            return res.status(400).json({ message: "User location is required" });
        }

        const plantRecommendations = await generatePlantReport({
            userLocation,
        });

        // Map recommendations to include user ID if present and prepare for database insertion
        const reportsToCreate = plantRecommendations.map(report => ({
            ...report,
            user: req.user ? req.user.Id : null,
            plantLocation: report.plantLocation // This matches model field name
        }));

        const plantReports = await Ai_Report_Model.insertMany(reportsToCreate);

        res.status(201).json({
            message: "Plant Recommendations Generated Successfully",
            plantReports
        })

    }
    catch (error) {
        let cleanMessage = error.message;
        try {
            // Attempt to parse Gemini's detailed JSON error message
            const parsed = JSON.parse(error.message);
            if (parsed.error && parsed.error.message) {
                cleanMessage = parsed.error.message;
            }
        } catch(e) {} // If it's not JSON, keep original message

        console.error("\n❌ === AI SERVICE ERROR ===");
        console.error("Endpoint: /api/plantReport");
        console.error("Reason:", cleanMessage);
        console.error("===========================\n");

        res.status(500).json({
            message: "Failed to generate garden report",
            error: cleanMessage,
        });
    }
};

export default generatePlantReportController;