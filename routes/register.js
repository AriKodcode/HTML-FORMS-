import express from 'express';
import checkBody from '../middleware/checkBody.js';
import { connectToMongoDB } from '../connection/connect_to_mongo.js';
import 'dotenv/config';
const register = express();

register.post('/', checkBody, async (req, res) => {
  try {
    const clientBody = req.body;
    const db = await connectToMongoDB(
      process.env.URI_MONGODB,
      process.env.DB_NAME,
    );
    await db.collection('students').insertOne(clientBody);
    return res.status(200).json(clientBody);
  } catch (err) {
    console.error(err.message);
  }
});
export default register;
