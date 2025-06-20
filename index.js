// const EventEmitter = require('events');
// const bus = new EventEmitter();

const URL = require("./models/url")
const express = require("express");
const urlRoute = require("./routes/url")
const {connectToMongoDB} = require("./connect");
const { timeStamp } = require('console');
const app = express();

const PORT = 8000;

connectToMongoDB("mongodb://localhost:27017/short-url")
.then(()=>console.log("Mongo db connected"));

app.use(express.json());

app.use("/url" , urlRoute);// routes routes 
//get routes controller
//routes
app.get("/:shortId" , async (req , res)=>{
    const shortId = req.params.shortId;
  const entry =  await URL.findOneAndUpdate({
        shortId
    },
{
    $push:{
        visitHistory : {
            timeStamp:Date.now()
        },
    } , 
}
)
if (entry) {
    return res.redirect(entry.redirectURL);
  } else {
    return res.status(404).json({ error: "Short uRL not found" });
  }
});

app.listen(PORT,()=>console.log(`on port: ${PORT}`));