const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const PORT = 3000;

app.use(async (req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");

    try {
        const response = await fetch(`https://api.nasa.gov/planetary/apod?api_key=eQrFgFaia9ZCttUJjpAQwtDGeKrJGaplThuvAtH5`);
        const data = await response.json();

        if (response.ok) {
            res.json(data);
        } else {
            console.error(data);
            res.status(500).json(data);
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Something went wrong" });
    }
});


app.listen(PORT, () => {
    console.log(`Running on port ${PORT}`)
});