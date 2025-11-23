import { GoogleGenerativeAI } from "@google/generative-ai";

export const createSession = (apiKey) => {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    return model;
};

export const startChat = async (apiKey, imageBase64, initialBlurb) => {
    const model = createSession(apiKey);

    const prompt = `
    You are an expert persona consultant. Your goal is to help the user become who they want to be by analyzing their current YouTube feed and their aspirations.
    
    Here is a screenshot of their current YouTube feed.
    Here is who they want to be: "${initialBlurb}"
    
    Analyze the feed to understand their current interests and psychology.
    Then, ask a question to dig deeper into their goals and how they want to change.
    Do not give advice yet. Just ask questions to build a persona.
    Start by acknowledging their current feed and their goal.
    Keep your response concise and conversational.
  `;

    const mimeType = imageBase64.split(';')[0].split(':')[1];
    const imagePart = {
        inlineData: {
            data: imageBase64.split(',')[1],
            mimeType: mimeType,
        },
    };

    const chat = model.startChat({
        history: [
            {
                role: "user",
                parts: [
                    { text: prompt },
                    imagePart
                ],
            },
        ],
    });

    const result = await chat.sendMessage("Start the conversation.");
    const response = result.response.text();

    return { chat, response };
};

export const sendMessage = async (chat, message) => {
    const result = await chat.sendMessage(message);
    return result.response.text();
};

export const generatePersonaSummary = async (apiKey, chatHistory) => {
    const model = createSession(apiKey);
    // Construct a history string or use the chat object if possible, 
    // but for a summary, a fresh call with context might be better or continuing the chat.
    // Let's continue the chat to ask for a summary.

    // Actually, we can just ask the existing chat instance to summarize.
    // But we need to pass the chat object around.
    // If we don't have the chat object (e.g. page refresh), we'd need to reconstruct history.
    // For MVP, let's assume we have the chat object or we just pass the history text.

    // If we are calling this from the component, we might not have the chat object if we didn't persist it well.
    // But in App.jsx we are keeping state.

    // Let's assume we pass the chat object.
    // Wait, passing complex objects like chat sessions through React state/props is fine but serializing them is hard.
    // Better to keep the chat instance in a ref or context, or just use the history to make new calls.

    // For simplicity in this "0-cost" client-side app, we can just keep the chat instance in the component or a global store.
    // But since we are splitting components, let's just use the history array to generate a summary with a new call if needed,
    // OR better, just ask the current chat session to summarize.

    // Refactoring: `startChat` returns the chat object. We will use that.
    return null; // Placeholder, logic will be in the component using the chat object.
};

export const getRecommendations = async (apiKey, personaSummary) => {
    const model = createSession(apiKey);
    const prompt = `
        Based on this persona summary:
        "${personaSummary}"
        
        Generate a list of 5-10 YouTube video search queries or specific video titles that this person should watch to start their transformation.
        For each recommendation, provide:
        1. Title
        2. A brief reason why.
        3. A search query for YouTube.
        
        Return the response as a JSON array of objects with keys: title, reason, query.
        Do not include markdown formatting like \`\`\`json. Just the raw JSON.
    `;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    try {
        // Clean up markdown if present
        const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
        return JSON.parse(cleanText);
    } catch (e) {
        console.error("Failed to parse JSON", e);
        return [];
    }
};
