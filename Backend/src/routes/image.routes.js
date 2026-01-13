const express = require('express');
const upload = require('../middlewares/upload.middleware');

const protect = require("../middlewares/auth.middleware");
const { createPostController } = require("../controllers/image.controller")

const router = express.Router();

router.post('/upload',protect,upload.single('image'),createPostController);

module.exports = router;

