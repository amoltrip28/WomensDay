const Woman = require('../models/Woman');
const ChatHistory = require('../models/ChatHistory');
const { generateChatResponse } = require('../services/openaiService');
const { searchSimilar } = require('../services/vectorService');
const { v4: uuidv4 } = require('crypto');

/**
 * Generate a simple session ID
 */
function makeSessionId() {
    return `session_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

/**
 * POST /api/chat — Chat with a historical figure
 */
async function chat(req, res, next) {
    try {
        const { womanId, message, chatHistory = [], sessionId } = req.body;

        if (!womanId || !message) {
            return res.status(400).json({
                success: false,
                message: 'womanId and message are required',
            });
        }

        const woman = await Woman.findById(womanId);
        if (!woman) {
            return res.status(404).json({
                success: false,
                message: 'Historical figure not found',
            });
        }

        // 1. Vector search for relevant context
        const relevantChunks = await searchSimilar(message, womanId, 5);
        const context = relevantChunks.map((c) => c.textChunk).join('\n\n');

        // 2. Build system prompt
        const systemPrompt = woman.personalityPrompt;

        // 3. Generate AI response
        const aiResponse = await generateChatResponse(
            systemPrompt,
            context,
            chatHistory,
            message
        );

        // 4. Persist to chat history
        const sid = sessionId || makeSessionId();
        await ChatHistory.findOneAndUpdate(
            { sessionId: sid, womanId },
            {
                $push: {
                    messages: {
                        $each: [
                            { role: 'user', content: message },
                            { role: 'assistant', content: aiResponse },
                        ],
                    },
                },
            },
            { upsert: true, new: true }
        );

        res.json({
            success: true,
            data: {
                response: aiResponse,
                sessionId: sid,
            },
        });
    } catch (error) {
        next(error);
    }
}

/**
 * POST /api/ask-legend — Ask a general question across all legends
 */
async function askLegend(req, res, next) {
    try {
        const { message } = req.body;

        if (!message) {
            return res.status(400).json({
                success: false,
                message: 'message is required',
            });
        }

        // Search across ALL women's knowledge
        const relevantChunks = await searchSimilar(message, null, 8);
        const context = relevantChunks.map((c) => c.textChunk).join('\n\n');

        // Get names of women whose context was retrieved
        const womanIds = [...new Set(relevantChunks.map((c) => c.womanId.toString()))];
        const women = await Woman.find({ _id: { $in: womanIds } }).select('name');
        const names = women.map((w) => w.name).join(', ');

        const systemPrompt = `You are a knowledgeable historian specializing in the contributions of remarkable women throughout history. Answer the question using the provided historical context. Reference specific women and their achievements. The following women are relevant to this question: ${names}. Speak passionately about their contributions and legacy.`;

        const aiResponse = await generateChatResponse(
            systemPrompt,
            context,
            [],
            message
        );

        res.json({
            success: true,
            data: {
                response: aiResponse,
                sourceLegends: women,
            },
        });
    } catch (error) {
        next(error);
    }
}

/**
 * GET /api/chat/history/:sessionId — Get chat history for a session
 */
async function getChatHistory(req, res, next) {
    try {
        const history = await ChatHistory.findOne({
            sessionId: req.params.sessionId,
        }).populate('womanId', 'name portrait');

        if (!history) {
            return res.json({ success: true, data: { messages: [] } });
        }

        res.json({ success: true, data: history });
    } catch (error) {
        next(error);
    }
}

module.exports = { chat, askLegend, getChatHistory };
