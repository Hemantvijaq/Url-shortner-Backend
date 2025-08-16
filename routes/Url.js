const express = require("express");

const router = express.Router();
const {HandleGenerateShortUrl ,getAnalytics} = require("../Controllers/Url")

router.post("/" ,HandleGenerateShortUrl)

router.get("/analytics/:shortId", getAnalytics)

module.exports = router; 