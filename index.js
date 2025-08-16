const express = require("express")
const urlRoute = require("./routes/Url")
const {connectToMongo} = require("./connect")
const Url = require("./models/url");

const app = express();
const PORT = 8001;

connectToMongo("mongodb://localhost:27017/shortUrl").then(() => console.log("connected to mongodb"))

app.use(express.json())
app.use("/url" , urlRoute);

app.get("/:shortId" ,async  (req, res) => {
const shortId  = req.params.shortId;
const entry = await Url.findOneAndUpdate({
  shortId
} ,{$push : {
    visitHistory : {
        timestamp : Date.now()
    },
}
})
res.redirect(entry.redirectUrl)
})

app.listen(PORT , () => console.log(`Server started at port : ${PORT}`))

