const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/hustlebridge");

const Job = mongoose.model("Job", {
  title: String,
  price: Number,
  status: String
});

app.get("/jobs", async (req, res) => {
  const jobs = await Job.find();
  res.json(jobs);
});

app.post("/jobs", async (req, res) => {
  const job = new Job({ ...req.body, status: "open" });
  await job.save();
  res.json(job);
});

app.listen(5000, () => console.log("Server running"));
