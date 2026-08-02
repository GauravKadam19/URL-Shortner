const { Router } = require("express");

const User = require("../models/user");

const router = Router();

const { handleShortUrl } = require("../controllers/url");
const { handleViewAnalytics } = require("../controllers/analytics");
const { handleRedirect } = require("../controllers/redirect");

router.post("/create-url", handleShortUrl);
router.get("/:id/analytics", handleViewAnalytics);
router.get("/:shortCode", handleRedirect);

module.exports = router;