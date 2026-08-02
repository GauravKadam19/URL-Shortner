require("dotenv").config();

const express = require("express");
const app = express();


const mongoose = require("mongoose");

const path = require("path");

const PORT = 8000;

const cookieParser = require("cookie-parser");

mongoose
.connect("mongodb://127.0.0.1:27017/snap-link")
.then(()=>console.log("MongoDB Connected"));



app.use(express.static(path.resolve("./public")));
app.use(express.urlencoded({extended: true}));
app.use(express.json({extended:true}));
app.use(cookieParser());

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

const { checkForAuthenticationCookie } = require("./middlewares/authentication.js");
app.use(checkForAuthenticationCookie("token"));

//routes
const userRoute = require("./routes/user.js");
const urlRoute = require("./routes/url");


const Url = require("./models/url");


app.use("/user", userRoute);

app.use("/url", urlRoute)

app.get("/logout", (req, res)=> {
    res.clearCookie("token").redirect("/");
})




app.get("/", async (req, res) => {
    let urls = [];

    if (req.user) {
        urls = await Url.find({ createdBy: req.user._id }).sort({ createdAt: -1 });
    }

    return res.render("home", { user: req.user, urls });
});


app.listen(PORT, ()=> console.log(`Server started at ${PORT}`));



