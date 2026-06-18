const express = require("express");
const testRoute = require("./routes/test.api");
const path = require("path");
const {config} = require("dotenv");
config()

const app = express();
app.use(express.json())
app.use(express.static(path.join(__dirname, "public")));

app.use((req,res,next)=> {
    console.log(`${req.method} ${req.url} ${new Date().toISOString()}`);
    next();
})

app.use("/", testRoute);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server listening on port http://localhost:${PORT}`);
})


