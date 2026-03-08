const Woman = require('../models/Woman');

/**
 * GET /api/women — List all historical figures
 */
async function getAllWomen(req, res, next) {
    try {
        const women = await Woman.find()
            .select('name profession summary portrait birthYear deathYear featured badges')
            .sort({ name: 1 });
        res.json({ success: true, data: women });
    } catch (error) {
        next(error);
    }
}

/**
 * GET /api/women/featured — Get the daily featured legend
 */
async function getFeaturedWoman(req, res, next) {
    try {
        const women = await Woman.find();
        if (women.length === 0) {
            return res.status(404).json({ success: false, message: 'No women found' });
        }
        // Rotate daily based on day of year
        const dayOfYear = Math.floor(
            (Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000
        );
        const featured = women[dayOfYear % women.length];
        res.json({ success: true, data: featured });
    } catch (error) {
        next(error);
    }
}

/**
 * GET /api/women/:id — Get full profile of a historical figure
 */
async function getWomanById(req, res, next) {
    try {
        const woman = await Woman.findById(req.params.id);
        if (!woman) {
            return res.status(404).json({ success: false, message: 'Historical figure not found' });
        }
        res.json({ success: true, data: woman });
    } catch (error) {
        next(error);
    }
}

module.exports = { getAllWomen, getWomanById, getFeaturedWoman };
