const express = require('express');
const { requestLogger } = require('./api/middlewares/requestLogger');
const { notFound } = require('./api/middlewares/notFound');
const { errorHandler } = require('./api/middlewares/errorHandler');
const routes = require('./api/routes');
const helmet = require('helmet');
const cors = require('cors');
const env = require('./shared/config/env');

const app = express();
app.use(helmet());
app.use(cors({ origin: env.clientUrl }));
app.use(requestLogger);
app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({ success: true, data: 'Server is running' });
});
app.use('/api', routes)
app.use(notFound);
app.use(errorHandler)

module.exports = {app}