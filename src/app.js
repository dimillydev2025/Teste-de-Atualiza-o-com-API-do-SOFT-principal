const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const connectDatabase = require('./config/database');
const swaggerDocument = require('./config/swagger');
const funcionarioRoutes = require('./routes/funcionarioRoutes');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.redirect('/api-docs'));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument, {
  explorer: true,
  customCssUrl: 'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.17.14/swagger-ui.min.css',
  customJs: [
    'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.17.14/swagger-ui-bundle.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.17.14/swagger-ui-standalone-preset.min.js'
  ]
}));

app.use('/api/funcionarios', async (req, res, next) => {
  try {
    await connectDatabase();
    next();
  } catch (error) {
    next(error);
  }
}, funcionarioRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
