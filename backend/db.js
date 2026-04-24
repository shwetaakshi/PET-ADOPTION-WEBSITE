const mongoose = require("mongoose");
const Pet = require("./models/Pet");

const samplePets = [
  {
    name: "Milo",
    type: "Dog",
    age: 2,
    breed: "Golden Retriever",
    description: "A playful and gentle companion who loves outdoor adventures and cuddles.",
    image: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Luna",
    type: "Cat",
    age: 3,
    breed: "Siamese",
    description: "Curious and affectionate, Luna enjoys quiet evenings and ear scratches.",
    image: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Coco",
    type: "Rabbit",
    age: 1,
    breed: "Mini Lop",
    description: "Soft, friendly, and easy to train with a calm personality.",
    image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Sky",
    type: "Bird",
    age: 4,
    breed: "Cockatiel",
    description: "A cheerful chatterbox who loves people and bright spaces.",
    image: "https://images.unsplash.com/photo-1501703979959-797917eb21c8?auto=format&fit=crop&w=800&q=80",
  },
];

const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/pet-adoption";
  await mongoose.connect(mongoUri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  const count = await Pet.countDocuments();
  if (count === 0) {
    await Pet.insertMany(samplePets);
    console.log("Sample pets inserted into the database.");
  }
};

module.exports = { connectDB };
