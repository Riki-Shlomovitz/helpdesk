const express = require('express');
const { requestLogger } = require('./api/middlewares/requestLogger');
const { notFound } = require('./api/middlewares/notFound');
const { errorHandler } = require('./api/middlewares/errorHandler');

const app = express();
app.use(requestLogger);
app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({ success: true, data: 'Server is running' });
});

app.use(notFound);
app.use(errorHandler)

module.exports = {app}