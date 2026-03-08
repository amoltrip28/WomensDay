const mongoose = require('mongoose');

const knowledgeSchema = new mongoose.Schema(
    {
        womanId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Woman',
            required: true,
        },
        textChunk: { type: String, required: true },
        embedding: { type: [Number], default: [] },
    },
    { timestamps: true }
);

knowledgeSchema.index({ womanId: 1 });

module.exports = mongoose.model('Knowledge', knowledgeSchema);
