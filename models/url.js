const mongoose = require("mongoose");

const UrlSchema = new mongoose.Schema({
    shortId : {
        type : String,
        required : true,
        unique : true,
    },
    redirectUrl : {
        type : String,
        required : true
    },
    visitHistory : [{timeStamp : {type : Number}}],
} ,{timestamps : true})


const Url = mongoose.model("url" , UrlSchema)

module.exports = Url; 