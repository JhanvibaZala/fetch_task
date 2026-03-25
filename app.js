require("dotenv").config();
const express = require('express');
const app = express();
const port = process.env.PORT;

const mysql = require('mysql2');
app.use(express.static('public'));
app.set("view engine", "ejs");
app.use(express.urlencoded({extended: true}));


// database ==================================
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    password: process.env.DB_PASSWORD,
    user: process.env.DB_USER,
    database: process.env.DB_NAME
})

db.connect(err => {
    if(err) {
        throw err
    }
    else {
        console.log("db connected successfully");
    }
})

// fetches ===================================
app.get("/getCountries", async(req,res) => {
    try {
        const [countries] = await db.promise().query(`SELECT * FROM countries`);
        console.log("Here in app.js")
        console.log(countries);
        console.log("inside countries")
        res.json(countries);
    } catch (err) {
        res.status(500).json({error : err.message})
    }
})

app.get("/getStates/:selectedCountry", async(req,res) => {
    const selectedCountry = req.params.selectedCountry;
    try {
        const [states] = await db.promise().query(
            `SELECT s.state_name AS state_name FROM states s JOIN countries c ON s.country_id = c.country_id WHERE c.country_name = ?`,
            [selectedCountry]
        );
        console.log(states);
        console.log("inside states")
        res.json(states);
    } catch (err) {
        res.status(500).json({error : err.message});
    }
})

app.get("/getCities/:stateName", async(req,res) => {
    const stateName = req.params.stateName;
    console.log("selected state : " + stateName)
    try {
        const [cities] = await db.promise().query(
            `SELECT c.city_name FROM cities c JOIN states s ON c.state_id = s.state_id WHERE s.state_name = ?`,
            [stateName]
        );
        console.log(cities);
        console.log("inside cities")
        res.json(cities);
        
    } catch (err) {
        res.status(500).json({error : err.message})
    }
})

// routes =====================================

app.get("/", async(req,res) => {
    try {
        const [countries] = await db.promise().query(`SELECT * FROM countries`);
        console.log(countries);
        res.render("index", {countries});
    } catch (error) {
        throw new Error(error);
    }
})

app.listen(port, () => {
    console.log(`listening to http://localhost:${port}`)
})