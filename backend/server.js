const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");
const Pet = require("./models/Pet");
const { connectDB } = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}).catch((err) => {
  console.error("Failed to connect to MongoDB:", err);
  process.exit(1);
});

app.get("/pets", async (req, res) => {
  try {
    const query = {};
    if (req.query.search) {
      const search = req.query.search.trim();
      query.$or = [
        { name: new RegExp(search, "i") },
        { breed: new RegExp(search, "i") },
        { type: new RegExp(search, "i") },
        { description: new RegExp(search, "i") },
      ];
    }
    const pets = await Pet.find(query).sort({ name: 1 });
    res.json(pets);
  } catch (error) {
    res.status(500).json({ message: "Unable to load pets." });
  }
});

app.get("/pets/:id", async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);
    if (!pet) {
      return res.status(404).json({ message: "Pet not found." });
    }
    res.json(pet);
  } catch (error) {
    res.status(500).json({ message: "Unable to load pet details." });
  }
});

app.post("/adopt", async (req, res) => {
  const { petId, name, email, phone, address, reason } = req.body;
  if (!petId || !name || !email || !phone || !address || !reason) {
    return res.status(400).json({ message: "Please complete all fields." });
  }

  try {
    const pet = await Pet.findById(petId);
    if (!pet) {
      return res.status(404).json({ message: "Selected pet was not found." });
    }
    res.json({ message: `Thank you, ${name}! Your adoption request for ${pet.name} has been submitted.` });
  } catch (error) {
    res.status(500).json({ message: "Unable to submit adoption request." });
  }
});

app.use(express.static(path.join(__dirname, "../frontend")));

app.get("*", (req, res) => {
  if (req.path.startsWith("/api") || req.path.startsWith("/pets") || req.path.startsWith("/adopt")) {
    return res.status(404).json({ message: "Endpoint not found." });
  }
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});
