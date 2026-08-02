const User = require("../models/user");


async function handleUserSignup(req, res) {
    const { name, email, password, role} = req.body;

    await User.create({
        name,
        email,
        password,
        role
    });

    return res.redirect("/");
}

async function handleUserSignin(req, res) {
    const {email, password} = req.body;
       
    try{
        const token = await User.matchPasswordAndGenerateToken(email, password);
        console.log(`token: ${token}`);

        return res.cookie('token', token).redirect("/");
    
    }
    catch(err) {
        return res.render("signin", {
            error: "Incorrect Email or Password"
        })
    }
    
}





module.exports = {
    handleUserSignup,
    handleUserSignin
}