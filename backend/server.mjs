import express from 'express'
import mongoose from 'mongoose';
import cors from 'cors'
import 'dotenv/config'
import helloWorld from './routes/hello-world.js';
import corsOption from './config/cors.config.js';
const uri = process.env.DATABASE_URI;
const clientURL = process.env.CLIENT;
const port = process.env.PORT;
const hostname = process.env.HOSTNAME;
const app = express()


// MIDDLEWARE
app.use(cors(corsOption(clientURL)))
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const connectDB = async () => {
  try {
    await mongoose.connect(uri);
    console.log(`✓ Successfully connected to MongoDB`);
  } catch (error) {
    console.error('✗ MongoDB connection error:', error.message);
    process.exit(1); 
  }
}

app.get('/hello-world', helloWorld)

const startServer = async () => {
  await connectDB()
    app.listen(port, hostname, () => {
    console.log(`✓ Server running on http://${hostname}:${port}`);
    console.log(`✓ Environment: ${process.env.NODE_ENV || 'development'}`);
  });
}

startServer().catch(err => {
  console.error('Failed to start server:', err);
  process.exit(1);
});