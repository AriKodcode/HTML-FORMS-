import express from 'express';

const home = express();

home.get('/', (req, res) => {
  res.sendFile(
    'C:/Users/internet/Desktop/html_css/week_8/day_2/HTML-FORMS/index.html',
  );
});
export default home;
