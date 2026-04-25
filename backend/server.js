require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const mongoSanitize = require('express-mongo-sanitize');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const connectDB = require('./config/db');
const { loadTorFeed, simulateNewThreats } = require('./services/torFeedService');

const apiRoutes = require('./routes/api');

const app = express();

// Connect to Database
connectDB();

// --- SECURITY FORTRESS MIDDLEWARE ---

// 0. Body Parser (Must be before sanitizers)
app.use(express.json());

// 1. Helmet: Secure HTTP Headers
app.use(helmet());

// 2. Strict CORS
const corsOptions = {
  origin: function (origin, callback) {
    if (!origin || origin.startsWith('chrome-extension://') || origin.startsWith('http://localhost:') || origin.startsWith('http://127.0.0.1:')) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

// 3. Express Mongo Sanitize: Prevent NoSQL Injection
// Note: express-mongo-sanitize currently throws "Cannot set property query" in newer Node/Express versions.
// Disabling for now to prevent server crashes on every request.
// app.use(mongoSanitize());

// 4. Rate Limiting
const apiLimiter = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 minutes
  max: 1000, // Increased limit because Dashboard polls 2 times every 5 seconds (240 requests / 10min)
  message: { message: 'Too many requests from this IP, please try again after 10 minutes' },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api', apiLimiter);

// -------------------------------------

// Swagger Documentation
let swaggerDocument;
try {
  swaggerDocument = YAML.load('./swagger.yaml');
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
} catch (e) {
  console.log('Swagger file not found or invalid');
}

// Routes
app.use('/api', apiRoutes);

// Initialization
const startServer = async () => {
  // Load initial dataset
  await loadTorFeed();
  // Start simulation
  simulateNewThreats();

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Swagger docs available at http://localhost:${PORT}/api-docs`);
  });
};

startServer();
