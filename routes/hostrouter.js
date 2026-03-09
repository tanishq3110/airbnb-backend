const path = require('path');



const express = require('express');
const hostRouter = express.Router();

// loacl module
const rootDir = require('../utils/pathutil');


hostRouter.get("/add-home",(req, res, next) => {
    res.sendFile(
        path.join(rootDir, "views", "add-home.html")
    );
    })

hostRouter.post("/add-home",(req, res, next) => {
    
    res.sendFile(
        path.join(rootDir, "views", "homeadded.html")
    );
    })

module.exports = hostRouter;

