require('dotenv').config();
const express = require('express');
const path = require('path');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', require('./routes/shop'));

// catch-all 404 for unknown URLs
app.use((req, res) => res.status(404).render('404', { message: 'Page not found' }));

// error handler (4 parameters), registered last
app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).render('500');
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
  })
  .catch(error => {
    console.error('Could not connect to MongoDB. Check MONGO_URI in .env and that MongoDB is running.');
    console.error(error.message);
    process.exit(1);
  });
