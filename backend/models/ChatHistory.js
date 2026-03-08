const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
    role: { type: String, enum: ['user', 'assistant', 'system'], required: true },
    content: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
});

const chatHistorySchema = new mongoose.Schema(
    {
        womanId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Woman',
            required: true,
        },
        sessionId: { type: String, required: true },
        messages: [messageSchema],
    },
    { timestamps: true }
);

chatHistorySchema.index({ sessionId: 1 });
chatHistorySchema.index({ womanId: 1, sessionId: 1 });

module.exports = mongoose.model('ChatHistory', chatHistorySchema);
