const crypto = require("crypto");
const Url = require("../models/url");

async function generateShortCode(longUrl) {
    let length = 6;
    let attempt = 0;

    while (attempt < 5) {
       
        const hashInput = attempt === 0 ? longUrl : `${longUrl}-${attempt}`;
        const hash = crypto.createHash("md5").update(hashInput).digest("hex");
        const code = hash.substring(0, length);

        const existing = await Url.findOne({ shortCode: code });

        if (!existing) {
            return code; 
        }

        if (existing.fullUrl === longUrl) {
            return existing.shortCode; 
        }

        attempt++; 
    }

    throw new Error("Could not generate a unique short code, please try again");
}

async function handleShortUrl(req, res) {
    // console.log("hello", req.user);
    // if(!req.user) return res.redirect("/user/signin");

    const { name, url } = req.body;
 
    try {
        const shortCode = await generateShortCode(url);
 
        const alreadyExists = await Url.findOne({ shortCode });
        if (!alreadyExists) {
            await Url.create({
                name,
                fullUrl: url,
                shortCode,
                createdBy: req.user?._id,
            });
        }
 
        return res.redirect("/");
 
    } catch (err) {
        console.error("Failed to create short URL:", err.message);
 
        return res.status(500).render("home", {
            error: "Something went wrong shortening your URL. Please try again.",
        });
    }
}
 
module.exports = {
    handleShortUrl,
};