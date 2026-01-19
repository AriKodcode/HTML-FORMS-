import express from 'express';
import home from './routes/home.js';
import register from './routes/register.js';
import students from './routes/students.js';

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/', home);
app.use('/register', register);
app.use('/students', students);

app.listen(3000, () => {
  console.log('server run');
});
