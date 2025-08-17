const {nanoid} = require("nanoid");
const Url = require("../models/url.js")

async function HandleGenerateShortUrl(req ,res){
    const body = req.body;
    if(!body.url) return res.status(400).json({error : "url is required"})
   const shortId  = nanoid(8)
   await Url.create({
    shortId : shortId,
    redirectUrl :  body.url,
    visitHistory : [],
    createdBy: req.user._id
   })
   
   return res.render("home" , {
    id: shortId
   })
}



async function getAnalytics(req ,res){
    const shortId =  req.parasm.shortID;
    const result = await Url.findOne({shortId});
    return res.json({totalClicks : result.visitHistory.length ,analytics : result.visitHistory})

}

module.exports = {
    HandleGenerateShortUrl,getAnalytics
}