import { generateChatResponse } from "../services/ai.service.js";

const chatController = async (req, res) => {
    try {
        const { message, conversationHistory } = req.body;

        if (!message) {
            return res.status(400).json({ message: "Message is required" });
        }

        const reply = await generateChatResponse({
            message,
            history: conversationHistory || []
        });

        res.status(200).json({
            message: "Chat response generated",
            reply
        });
    } catch (error) {
        console.error("Chat Error:", error);
        res.status(500).json({
            message: "Failed to generate chat response",
            error: error.message,
        });
    }
};

export default chatController;
