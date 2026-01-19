import express from 'express';
import { connectToMongoDB } from '../connection/connect_to_mongo.js';
import 'dotenv/config';

const students = express();

students.get('/', async (req, res) => {
  try {
    const db = await connectToMongoDB(
      process.env.URI_MONGODB,
      process.env.DB_NAME,
    );
    const students = await db.collection('students').find().toArray();

    res.status(200).json(students);
  } catch (err) {
    console.error(err.message);
  }
});
export default students;
