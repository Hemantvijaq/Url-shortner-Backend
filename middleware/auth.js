const {getUser} = require("../service/auth")


async function restrictTologgedInuserOnly(req ,res , next) {
    
    const userUid = req.cookies?.uid

    if(!userUid) return res.redirect("/login")
        const user = getUser("userUid")

    if(!user) return res.redirect("login")

        req.user = user;
        next();

}

async function checkAuth(req ,res , next) {
    
    const userUid = req.cookies?.uid

        req.user = user;
        next();

}

module.export = {
    restrictTologgedInuserOnly,checkAuth
}