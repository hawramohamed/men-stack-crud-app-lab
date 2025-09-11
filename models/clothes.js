const mongoose = require("mongoose");

const clothesSchema = new mongoose.Schema({
  name: String,
  isAvailable: Boolean,
  stock: Number,
});

const Clothes = mongoose.model('Clothes', clothesSchema);

module.exports = Clothes; 