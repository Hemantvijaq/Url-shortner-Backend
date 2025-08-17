const express = require("express");
const router = express.Router();
const {HandleuserSignUp , HandleUserLogin} = require("../Controllers/user");
const { route } = require("./Url");

router.post("/",HandleuserSignUp)
router.post("/login" , HandleUserLogin)

module.exports = router;