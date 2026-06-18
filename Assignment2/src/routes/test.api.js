const express = require("express");
const path = require("path");

const router = express.Router();

router.get("/", (req,res) => {
    res.status(200).sendFile(path.join(__dirname, "..", "views", "index.html"));
})

router.post("/user", (req,res) => {
    const {name, email} = req.body;
    if(!name || !email){
        return res.status(400).json({success:false, message:"Missing fields"});
    }
    res.status(200).send(`Hello, ${name}!`);
})

router.get("/user/:id", (req,res) => {
    const {id} = req.params
    res.status(200).send(`User ${id} profile`);
})

module.exports = router;