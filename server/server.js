const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Url = require('./models/url.model')
require("dotenv").config();

const urlRoutes = require("./routes/url.routes");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected");
    })
    .catch((err) => {
        console.log(err);
    });

app.get("/", (req, res) => {
    res.json({
        message: "URL Shortener API is running"
    });
});

app.use("/api/url",urlRoutes)

app.get("/:shortId",async(req,res)=>{
    try{
        const {shortId} = req.params
        const url = await Url.findOne({shortId})
        if(!url){
            return res.status(404).json({
                message:"Short URL not found"
            })
        }
        url.clicks += 1;

        await url.save();

        res.redirect(url.originalUrl);
    }
    catch(error){
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
})

app.listen(3000, () => {
    console.log("Server running on port 3000");
});