const { UAParser } = require("ua-parser-js");
const geoip = require("geoip-lite");
const Url = require("../models/url");
const Analytics = require("../models/analytics");

async function handleRedirect(req, res) {
    const { shortCode } = req.params;

    try {
       
        const entry = await Url.findOneAndUpdate(
            { shortCode },
            { $inc: { clicks: 1 } },
            { new: true }
        );

        if (!entry) {
            return res.status(404).render("404");
        }

        const ip =
            req.headers["x-forwarded-for"]?.split(",")[0].trim() ||
            req.socket.remoteAddress;

       
        const geo = geoip.lookup(ip);

        
        const parser = new UAParser(req.headers["user-agent"]);
        const uaResult = parser.getResult();

        
        await Analytics.create({
            url: entry._id,
            ip,
            country: geo?.country || "Unknown",
            city: geo?.city || "Unknown",
            deviceType: uaResult.device.type || "desktop",
            browser: uaResult.browser.name || "Unknown",
            os: uaResult.os.name || "Unknown",
        });

        
        return res.redirect(entry.fullUrl);

    } catch (err) {
        console.error("Redirect failed:", err.message);
        return res.status(500).render("404");
    }
}

module.exports = { handleRedirect };