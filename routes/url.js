const express = require("express");
const {handleGenrateNewShortURL,handleGetAnalytics} = require("../controller/url");
const router = express.Router();

router.post("/",handleGenrateNewShortURL);

router.get("/analytic/:shortId",handleGetAnalytics);
module.exports = router;
