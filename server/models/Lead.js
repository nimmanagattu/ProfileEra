const mongoose = require('mongoose');

const LeadSchema = new mongoose.Schema({
  name: String,
  contact: String,
  linkedin: String,
  naukri: String,
  resume: String,
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Lead', LeadSchema);
