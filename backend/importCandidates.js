const csv = require("csvtojson");
const mongoose = require("mongoose");
const Candidate = require("./models/Candidate");
require("dotenv").config();


mongoose.connect(process.env.MONGO_URI,);



csv()
.fromFile("./candidates.csv")
.then(async (data) => {
  const formatted = data.map(c => ({
    state: c.STATE,
    constituency: c.CONSTITUENCY,
    name: c.NAME,
    party: c.PARTY,
    symbol: c.SYMBOL
  }));

  await Candidate.insertMany(formatted);
  console.log("Candidates imported successfully");
  process.exit();
});
