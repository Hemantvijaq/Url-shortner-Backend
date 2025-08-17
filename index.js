const express = require("express")
const urlRoute = require("./routes/Url")
const {connectToMongo} = require("./connect")
const Path = require("path")
const staticRoute = require("./routes/staticRouter");
const  Url  = require("./models/url.js");
const {cookieParser} = require("cookie-parser")
const  userRoute = require("./routes/user")
const {restrictTologgedInuserOnly,checkAuth} = require("./middleware/auth.js")

const app = express();
const PORT = 8001;

connectToMongo("mongodb://localhost:27017/shortUrl").then(() => console.log("connected to mongodb"))


app.set("view engine", "ejs")
app.set("views",Path.resolve("./views"))
app.use(express.json())
app.use(express.urlencoded({extended : false}))

app.use(cookieParser());
app.use("/user", restrictTologgedInuserOnly,userRoute);
app.use("/url" , urlRoute);
app.use("/" , checkAuth ,staticRoute);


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

