const { Router } = require("express");

const User = require("../models/user");

const router = Router();

const {handleUserSignin, handleUserSignup} = require("../controllers/user");

router.get("/signin", (req, res)=> {   // user/signin
    return res.render("signin.ejs");
});

router.post("/signin", handleUserSignin);  // user/signin

router.get("/signup", (req, res)=> {
    return res.render("signup.ejs");  // user/signup
});


router.post("/signup", handleUserSignup); // user/signup

module.exports = router;