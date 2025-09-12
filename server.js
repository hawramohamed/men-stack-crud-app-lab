const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const methodOverride = require('method-override');
const morgan = require('morgan');
const mongoose = require('mongoose');
const path = require("path");

const PORT = 3000;
const app = express();

//DB Connection 

mongoose.connect(process.env.MONGODB_URI);
mongoose.connection.on("connected", () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

//models
const Clothes = require('./models/clothes.js');

//middleware

app.use(express.urlencoded({ extended: false }));
app.use(methodOverride('_method'));
app.use(morgan('dev'));

app.use(express.static(path.join(__dirname, "public")));

//routes

app.get("/", async (req, res) => {
    res.render('index.ejs');
});

app.get("/clothes", async (req, res) => {
    const allClothes = await Clothes.find();
    console.log(allClothes);
    res.render("clothes/index.ejs", { clothes: allClothes});
});

app.post("/clothes", async (req, res) => {
    if (req.body.isAvailable === "on"){
        req.body.isAvailable = true;
    } else {
        req.body.isAvailable = false;
    }
    await Clothes.create(req.body);
    res.redirect("/clothes");
});

app.get("/clothes/new", (req, res) => {
    res.render("clothes/new.ejs");
});

app.get("/clothes/:clothingId", async (req, res) => {
    const foundClothes = await Clothes.findById(req.params.clothingId);
    res.render("clothes/show.ejs", { clothes: foundClothes});
})

app.delete("/clothes/:clothingId", async (req, res) => {
  await Clothes.findByIdAndDelete(req.params.clothingId);
  res.redirect("/clothes");
});


app.get("/clothes/:clothingId/edit", async (req, res) => {
  const clothingId = req.params.clothingId;
  const clothes = await Clothes.findById(clothingId);
  res.render('clothes/edit.ejs', {clothes});
});

app.put("/clothes/:clothingId", async (req, res) => {
  
  
  if (req.body.isAvailable === "on") {
    req.body.isAvailable = true;
  } else {
    req.body.isAvailable = false;
  }
  
  const clothingId = req.params.clothingId;
  
  await Clothes.findByIdAndUpdate(clothingId, req.body);

  
  res.redirect(`/clothes/${clothingId}`);
});

//listening
app.listen(PORT, () => {
  console.log('Listening on port 3000');
});