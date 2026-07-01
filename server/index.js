const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const cookieParser = require('cookie-parser');
require('dotenv').config();
const cors=require('cors')

const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI =
  process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/coffee_shop';

// Resolve Connect Mongo store class
let sessionStore;
if (typeof MongoStore.create === 'function') {
  sessionStore = MongoStore.create({
    mongoUrl: MONGO_URI,
    collectionName: 'sessions',
    ttl: 14 * 24 * 60 * 60,
  });
} else if (
  MongoStore.default &&
  typeof MongoStore.default.create === 'function'
) {
  sessionStore = MongoStore.default.create({
    mongoUrl: MONGO_URI,
    collectionName: 'sessions',
    ttl: 14 * 24 * 60 * 60,
  });
} else {
  // Legacy
  sessionStore = new MongoStore({
    url: MONGO_URI,
    collection: 'sessions',
    ttl: 14 * 24 * 60 * 60,
  });
}

// Connect to MongoDB
mongoose
  .connect(MONGO_URI)
  .then(() => console.log('Successfully connected to MongoDB.'))
  .catch((err) => {
    console.error('Failed to connect to MongoDB:', err);
    process.exit(1);
  });

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({
  origin:'http://localhost:5173',
  credentials:true,
}));

// Express Session Middleware with MongoDB Store storage
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'superSecretCoffeeKey123',
    resave: false,
    saveUninitialized: true,
    store: sessionStore,
    cookie: {
      maxAge: 14 * 24 * 60 * 60 * 1000, // 14 days

      httpOnly: true,
      secure: false, // Set to true if deploying with HTTPS
      sameSite: 'lax',
    },
  }),
);

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Base route test
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Coffee & Cake Shop CRUD API API.' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res
    .status(500)
    .json({ message: 'Something went wrong!', error: err.message });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
