const nodemailer = require("nodemailer");
const bcrypt = require("bcrypt");
const express = require("express");
const bodyParser = require("body-parser");
const fs = require("fs");
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.post("/register", (req, res) => {
    const { username, password } = req.body;

    const users = JSON.parse(fs.readFileSync("users.json"));

    if (users[username]) {
        return res.send("User already exists!");
    }

    users[username] = { password };
    fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

    res.redirect("/success.html");
});


app.post("/login", (req, res) => {
    const { username, password } = req.body;

    const users = JSON.parse(fs.readFileSync("users.json"));

    if (!users[username] || users[username].password !== password) {
        return res.send("Invalid username or password");
    }

    res.redirect("/home.html");
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
