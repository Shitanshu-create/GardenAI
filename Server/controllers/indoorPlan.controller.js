import { generateIndoorGrowingPlan } from "../services/ai.service.js";

const indoorPlanController = async (req, res) => {
    try {
        const { plantName } = req.body;

        if (!plantName) {
            return res.status(400).json({ error: "Plant name is required" });
        }

        const plan = await generateIndoorGrowingPlan({ plantName });

        res.status(200).json(plan);
    } catch (error) {
        let cleanMessage = error.message;
        try {
            const parsed = JSON.parse(error.message);
            if (parsed.error && parsed.error.message) {
                cleanMessage = parsed.error.message;
            }
        } catch(e) {}

        console.error("\n❌ === AI SERVICE ERROR ===");
        console.error("Endpoint: /api/plants/indoor-plan");
        console.error("Reason:", cleanMessage);
        console.error("===========================\n");

        res.status(500).json({ error: cleanMessage || "Failed to generate indoor growing plan" });
    }
};

export default indoorPlanController;
