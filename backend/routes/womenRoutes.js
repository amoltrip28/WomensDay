const express = require('express');
const router = express.Router();
const {
    getAllWomen,
    getWomanById,
    getFeaturedWoman,
} = require('../controllers/womenController');

router.get('/featured', getFeaturedWoman);
router.get('/', getAllWomen);
router.get('/:id', getWomanById);

module.exports = router;
