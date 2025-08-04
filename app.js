const mongoose = require("mongoose");

const mongoURI = 'mongodb://localhost:27017/mydatabase'; // for local MongoDB
// Example Atlas URI: 'mongodb+srv://username:password@cluster0.mongodb.net/mydatabase?retryWrites=true&w=majority'

async function connectToMongoDB() {
  try {
    await mongoose.connect(mongoURI, {
    });

    console.log('✅ Connected to MongoDB successfully');
  } catch (error) {
    console.error('❌ Error connecting to MongoDB:', error);
  }
}

connectToMongoDB();