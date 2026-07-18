import axios from 'axios';

const api = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true
});

export async function getPlantRecommendations({ location }) {
    try {
        const response = await api.post("/api/plantReport", {
            userLocation: location
        });
        return response.data;
    } catch (err) {
        console.error("Error fetching plant recommendations:", err);
        throw err;
    }
}

export async function getPlantCare({ plantName, category }) {
    try {
        const response = await api.post("/api/plantReport/care", {
            plantName,
            category
        });
        return response.data;
    } catch (err) {
        console.error("Error fetching plant care plan:", err);
        throw err;
    }
}

export async function sendChatMessage({ message, history }) {
    try {
        const response = await api.post("/api/plantReport/chat", {
            message,
            conversationHistory: history
        });
        return response.data;
    } catch (err) {
        console.error("Error sending chat message:", err);
        throw err;
    }
}
