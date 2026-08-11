const Url = require('../models/url.model')
const {nanoid} = require("nanoid")

const createShortUrl = async(req,res)=>{
    try{
        const {originalUrl} = req.body;

        if(!originalUrl){
            return res.status(400).json({
                message:"URL is required"
            })
        }

        const shortId = nanoid(6);

        const url = await Url.create({
            originalUrl,
            shortId
        })

        res.status(201).json({
            message:"Short URL created successfully",
            shortUrl:`Your Shorted Url : ${shortId}`,
            data:url
        })

    }
    catch(error){
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
}


module.exports = {createShortUrl}


// https://youtube.com/shorts/RADU9_77S5s?si=3jwntsiGsVH-WM2U