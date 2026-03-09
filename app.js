const path = require('path');



const express = require('express');

// loacl module
const userRouter = require('./routes/userrouter');
const hostRouter = require('./routes/hostrouter');
const rootDir = require('./utils/pathutil');


const app = express();

app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
})

app.use(express.urlencoded());

app.use(userRouter);
app.use("/host", hostRouter);


app.use((req, res, next) => {
    res.status(404).sendFile(
        path.join(rootDir, "views", "404.html")
    );
})


const port = 3000;
app.listen(port, () => {
  console.log(`Server is running on port http://localhost:${port}`);
});