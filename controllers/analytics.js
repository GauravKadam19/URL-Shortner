const Url = require("../models/url");
const Analytics = require("../models/analytics");

async function handleViewAnalytics(req, res) {
    const { id } = req.params; 

    try {
        const url = await Url.findById(id);

        if (!url) {
            return res.status(404).render("404");
        }

        
        if (String(url.createdBy) !== String(req.user._id)) {
            return res.status(403).render("404");
        }

        
        const clicks = await Analytics.find({ url: id }).sort({ createdAt: -1 });

        
        const deviceBreakdown = {};
        clicks.forEach((click) => {
            const type = click.deviceType || "desktop";
            deviceBreakdown[type] = (deviceBreakdown[type] || 0) + 1;
        });

       
        const countryBreakdown = {};
        clicks.forEach((click) => {
            const country = click.country || "Unknown";
            countryBreakdown[country] = (countryBreakdown[country] || 0) + 1;
        });

       
        return res.render("analytics", {
            url,
            clicks,
            deviceBreakdown,
            countryBreakdown,
            user: req.user
        });

    } catch (err) {
        console.error("Failed to load analytics:", err.message);
        return res.status(500).render("404");
    }
}

module.exports = { handleViewAnalytics };