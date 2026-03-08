const Groq = require('groq-sdk');

let groq = null;

function getClient() {
    if (!groq && process.env.GROQ_API_KEY && process.env.GROQ_API_KEY !== 'your_groq_api_key_here') {
        groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
    }
    return groq;
}

const CHAT_MODEL = process.env.GROQ_MODEL || 'llama-3.3-70b-versatile';

/**
 * Generate a chat response using Groq (Llama)
 */
async function generateChatResponse(systemPrompt, context, chatHistory, userMessage) {
    const client = getClient();

    if (!client) {
        return generateMockResponse(systemPrompt, userMessage);
    }

    const messages = [
        { role: 'system', content: systemPrompt },
    ];

    if (context) {
        messages.push({
            role: 'system',
            content: `Use the following historical context to inform your response:\n\n${context}`,
        });
    }

    if (chatHistory && chatHistory.length > 0) {
        const recentHistory = chatHistory.slice(-10);
        messages.push(...recentHistory);
    }

    messages.push({ role: 'user', content: userMessage });

    try {
        const completion = await client.chat.completions.create({
            model: CHAT_MODEL,
            messages,
            max_tokens: 500,
            temperature: 0.8,
        });
        return completion.choices[0].message.content;
    } catch (error) {
        console.error('Groq API error:', error.message);
        return generateMockResponse(systemPrompt, userMessage);
    }
}

/**
 * Generate a deterministic mock embedding (1536-dim vector)
 * Groq does not support embeddings, so we use mock embeddings for vector search.
 */
function generateEmbedding(text) {
    return Promise.resolve(generateMockEmbedding(text));
}

/**
 * Mock response when Groq key is not available
 */
function generateMockResponse(systemPrompt, userMessage) {
    const nameMatch = systemPrompt.match(/You are ([^,.]+)/);
    const name = nameMatch ? nameMatch[1] : 'a historical figure';

    const responses = [
        `As ${name}, I find your question about "${userMessage.slice(0, 50)}..." quite fascinating. Throughout my life, I faced many challenges that shaped my perspective on such matters. My work was driven by an unyielding passion to push the boundaries of what was thought possible.`,
        `What an excellent question! During my time, "${userMessage.slice(0, 50)}..." was something I pondered deeply. I believe that perseverance and dedication are the keys to overcoming any obstacle. Let me share with you a perspective from my own experience...`,
        `I'm so glad you asked about this. As ${name}, I lived through extraordinary times. My journey taught me that every setback is simply a setup for a greater comeback. The pursuit of knowledge and truth was always my guiding light.`,
    ];

    return responses[Math.floor(Math.random() * responses.length)];
}

/**
 * Generate a deterministic mock embedding (1536-dim vector)
 */
function generateMockEmbedding(text) {
    const embedding = new Array(1536);
    let seed = 0;
    for (let i = 0; i < text.length; i++) {
        seed = ((seed << 5) - seed + text.charCodeAt(i)) | 0;
    }
    for (let i = 0; i < 1536; i++) {
        seed = ((seed << 5) - seed + i) | 0;
        embedding[i] = (seed % 1000) / 1000;
    }
    return embedding;
}

module.exports = {
    generateChatResponse,
    generateEmbedding,
    generateMockResponse,
    generateMockEmbedding,
};
