import { GoogleGenAI, Type } from "@google/genai";

const plantReportSchema = {
    type: "ARRAY",
    items: {
        type: "OBJECT",
        properties: {
            plantName: {
                type: "STRING",
                description: "The name of the plant recommended for the user location",
            },
            plantDescription: {
                type: "STRING",
                description: "A brief description of the plant and why it suits the location",
            },
            plantClimate: {
                type: "STRING",
                description: "The climate requirements for this plant",
            },
            plantLocation: {
                type: "STRING",
                description: "Specific ideal location spot (e.g., Indoor, Balcony, Backyard)",
            },
            plantSoilType: {
                type: "STRING",
                description: "Recommended soil type",
            },
            plantCareType: {
                type: "STRING",
                description: "Maintenance level. MUST BE EXACTLY ONE OF: Low Maintenance, Moderate Maintenance, or High Maintenance",
            },
            plantSurvivalScore: {
                type: "NUMBER",
                description: "Estimated survival score (0-100) based on location",
            },
            plantWaterRequirement: {
                type: "STRING",
                description: "Watering frequency and volume",
            },
            plantSunlightRequirement: {
                type: "STRING",
                description: "Sunlight exposure needs",
            },
            category: {
                type: "STRING",
                description: "Category of the plant (e.g., Herbs, Flowers, Vegetables, Fruits, Succulents)",
            },
            seasonal: {
                type: "STRING",
                description: "Seasonal type (e.g., Annual, Perennial, Summer, Winter)",
            },
            tag: {
                type: "STRING",
                description: "A short, catchy tag for the plant (e.g., Easy to grow, Fast growing)",
            }
        },
        required: [
            "plantName",
            "plantDescription",
            "plantClimate",
            "plantLocation",
            "plantSoilType",
            "plantCareType",
            "plantSurvivalScore",
            "plantWaterRequirement",
            "plantSunlightRequirement",
            "category",
            "seasonal",
            "tag"
        ],
    },
};

const plantCareSchema = {
    type: "OBJECT",
    properties: {
        climate: { type: "STRING" },
        watering: { type: "STRING" },
        soil: { type: "STRING" },
        pests: { type: "STRING" },
        tips: {
            type: "ARRAY",
            items: { type: "STRING" },
            minItems: 3,
            maxItems: 3
        },
        harvest: { type: "STRING" }
    },
    required: ["climate", "watering", "soil", "pests", "tips", "harvest"]
};

const indoorPlanSchema = {
    type: "OBJECT",
    properties: {
        isLegal: {
            type: "BOOLEAN",
            description: "Set to false if the plant is typically illegal to grow (e.g., narcotics). True otherwise."
        },
        errorMessage: {
            type: "STRING",
            description: "If isLegal is false, provide a polite refusal message. Otherwise leave empty."
        },
        lighting: { type: "STRING", description: "Required light duration and intensity/type (e.g., 14-16 hours full-spectrum LED)" },
        temperature: { type: "STRING", description: "Ideal day and night temperature range" },
        humidity: { type: "STRING", description: "Ideal relative humidity percentage" },
        medium: { type: "STRING", description: "Recommended growing medium (e.g., potting mix, hydroponic DWC, coco coir)" },
        nutrients: { type: "STRING", description: "Fertilization/nutrient requirements" },
        steps: {
            type: "ARRAY",
            items: { type: "STRING" },
            description: "Step-by-step route to growing the plant indoors from seed/cutting to maturity"
        }
    },
    required: ["isLegal", "errorMessage", "lighting", "temperature", "humidity", "medium", "nutrients", "steps"]
};


async function generatePlantReport({ userLocation }) {

    const ai = new GoogleGenAI({
        apiKey: process.env.GOOGLE_GENAI_API_KEY,
    });

    const prompt = `You are a gardening expert. User Location: ${userLocation}. 
    Analyze the climate, typical soil, and environmental conditions of this location. 
    Generate a list of 8-10 diverse and suitable plants that can thrive there. 
    For each plant, provide detailed care information according to the schema. 
    Make sure the 'category' is one of: Herbs, Flowers, Vegetables, Fruits, Succulents.`;

    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: plantReportSchema,
        }
    })

    const result = JSON.parse(response.text);
    return result;
}

async function generatePlantCare({ plantName, category }) {
    const ai = new GoogleGenAI({
        apiKey: process.env.GOOGLE_GENAI_API_KEY,
    });

    const prompt = `Give me a concise gardening care guide for ${plantName} (${category || 'General'}). Include:
    1. Best climate & temperature range
    2. Watering schedule & tips
    3. Soil requirements
    4. Common pests & diseases
    5. Top 3 growing tips
    6. Harvest/bloom time
    
    Respond as a JSON object matching the provided schema.`;

    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: plantCareSchema,
        }
    })

    const result = JSON.parse(response.text);
    return result;
}

async function generateIndoorGrowingPlan({ plantName }) {
    const ai = new GoogleGenAI({
        apiKey: process.env.GOOGLE_GENAI_API_KEY,
    });

    const prompt = `You are a professional indoor gardening and controlled environment agriculture expert. 
    The user wants a detailed guide on how to grow the following plant indoors: "${plantName}".
    
    IMPORTANT SAFETY RULE: If the plant "${plantName}" is widely recognized as illegal to grow (e.g., controlled substances like coca, opium poppy, or marijuana without specifying legal jurisdictions), you MUST refuse to provide instructions. In such cases, set "isLegal" to false and provide a polite refusal in "errorMessage". Leave other fields empty or provide N/A.
    
    If the plant is legal and safe to grow, set "isLegal" to true, "errorMessage" to an empty string, and provide a comprehensive indoor growing plan including lighting, temperature, humidity, growing medium, nutrients, and a step-by-step route.
    
    Respond as a JSON object matching the provided schema.`;

    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: indoorPlanSchema,
        }
    });

    const result = JSON.parse(response.text);
    return result;
}

async function generateChatResponse({ message, history }) {
    const ai = new GoogleGenAI({
        apiKey: process.env.GOOGLE_GENAI_API_KEY,
    });

    const systemPrompt = "You are a helpful and knowledgeable Garden Guru AI assistant. Focus ONLY on answering the user's immediate question. Do NOT bring up or answer previous questions from the chat history. Provide a succinct, expert answer. Keep responses friendly and encouraging. Use emojis where appropriate.";
    
    const contents = [
        { role: "user", parts: [{ text: systemPrompt }] },
        { role: "model", parts: [{ text: "Understood. I will focus only on answering the immediate question." }] }
    ];

    // We can include a limited history (last 2 interactions) just for conversational context,
    // but the system prompt is strictly instructing it to answer only the newest message.
    if (history && history.length > 0) {
        const recentHistory = history.slice(-4); // keep it very brief
        for (const msg of recentHistory) {
            if (msg.role === "user" || msg.role === "model") { 
               contents.push({ role: msg.role === "assistant" ? "model" : msg.role, parts: [{ text: msg.content }] });
            }
        }
    }

    // Push the newest message
    contents.push({ role: "user", parts: [{ text: message }] });

    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: contents,
    });

    return response.text;
}

export { generatePlantReport, generatePlantCare, generateChatResponse, generateIndoorGrowingPlan };
export default generatePlantReport;
