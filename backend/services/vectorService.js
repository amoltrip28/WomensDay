const Knowledge = require('../models/Knowledge');
const { generateEmbedding } = require('./openaiService');

/**
 * Compute cosine similarity between two vectors
 */
function cosineSimilarity(a, b) {
    if (a.length !== b.length) return 0;
    let dotProduct = 0;
    let normA = 0;
    let normB = 0;
    for (let i = 0; i < a.length; i++) {
        dotProduct += a[i] * b[i];
        normA += a[i] * a[i];
        normB += b[i] * b[i];
    }
    normA = Math.sqrt(normA);
    normB = Math.sqrt(normB);
    if (normA === 0 || normB === 0) return 0;
    return dotProduct / (normA * normB);
}

/**
 * Search for similar knowledge chunks given a query
 * @param {string} query - User's question
 * @param {string|null} womanId - Optional: filter to specific woman
 * @param {number} topK - Number of results to return
 */
async function searchSimilar(query, womanId = null, topK = 5) {
    const queryEmbedding = await generateEmbedding(query);

    const filter = {};
    if (womanId) {
        filter.womanId = womanId;
    }

    const knowledgeChunks = await Knowledge.find(filter).lean();

    if (knowledgeChunks.length === 0) return [];

    const scored = knowledgeChunks
        .filter((chunk) => chunk.embedding && chunk.embedding.length > 0)
        .map((chunk) => ({
            ...chunk,
            score: cosineSimilarity(queryEmbedding, chunk.embedding),
        }))
        .sort((a, b) => b.score - a.score)
        .slice(0, topK);

    return scored;
}

/**
 * Index knowledge chunks for a specific woman
 * @param {string} womanId - The woman's MongoDB ID
 * @param {string[]} chunks - Array of text chunks to index
 */
async function indexKnowledge(womanId, chunks) {
    const knowledgeDocs = [];

    for (const chunk of chunks) {
        const embedding = await generateEmbedding(chunk);
        knowledgeDocs.push({
            womanId,
            textChunk: chunk,
            embedding,
        });
    }

    await Knowledge.insertMany(knowledgeDocs);
    return knowledgeDocs.length;
}

module.exports = {
    searchSimilar,
    indexKnowledge,
    cosineSimilarity,
};
