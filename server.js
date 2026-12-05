const express = require("express");
require("dotenv").config();

const app = express();

const PORT = process.env.PORT || 8080;

app.listen(PORT , ()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
});

app.use(express.static("frontend"));