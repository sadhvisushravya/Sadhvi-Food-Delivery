const crypto = require('crypto');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');
const MENU = require('./menu');

const port = process.env.PORT || 3002;
const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost/signup';
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:3000')
  .split(',')
  .map((origin) => origin.trim().replace(/\/$/, ''))
  .filter(Boolean);

let jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret) {
  // Without a fixed secret, everyone is logged out whenever the server restarts.
  console.warn('JWT_SECRET is not set. Using a temporary secret; logins will reset on restart.');
  jwtSecret = crypto.randomBytes(32).toString('hex');
}

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
  },
  { timestamps: true }
);
const User = mongoose.model('User', userSchema, 'users');

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    items: [
      {
        _id: false,
        menuId: String,
        name: String,
        price: Number,
        quantity: Number,
      },
    ],
    total: { type: Number, required: true },
    address: {
      fullName: String,
      phone: String,
      line1: String,
      landmark: String,
      city: String,
      state: String,
      pincode: String,
    },
    paymentMethod: { type: String, default: 'Cash on Delivery' },
    status: { type: String, default: 'Placed' },
  },
  { timestamps: true }
);
const Order = mongoose.model('Order', orderSchema, 'orders');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Used so a login for an unknown email takes as long as one for a known email.
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', 10);

const app = express();
app.set('trust proxy', 1);
app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

const limiter = (max, message) =>
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    message: { status: 0, message },
  });
const signupLimiter = limiter(20, 'Too many signup attempts. Please try again later.');
const loginLimiter = limiter(30, 'Too many login attempts. Please try again later.');
const orderLimiter = limiter(60, 'Too many requests. Please try again later.');

const fail = (res, code, message) => res.status(code).json({ status: 0, message });

// Returns the trimmed string, or null if it is missing or outside the length limits.
const text = (value, min, max) => {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed.length >= min && trimmed.length <= max ? trimmed : null;
};

const requireAuth = (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return fail(res, 401, 'Please log in to continue.');
  try {
    req.userId = jwt.verify(token, jwtSecret).sub;
    return next();
  } catch (err) {
    return fail(res, 401, 'Your session has expired. Please log in again.');
  }
};

const publicUser = (user) => ({ id: user._id, name: user.name, email: user.email });

const publicOrder = (order) => ({
  id: order._id,
  items: order.items,
  total: order.total,
  address: order.address,
  paymentMethod: order.paymentMethod,
  status: order.status,
  createdAt: order.createdAt,
});

app.get('/', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/signup', signupLimiter, async (req, res) => {
  const { name, email, password } = req.body || {};

  if (!text(name, 1, 100)) return fail(res, 400, 'Name is required.');
  if (typeof email !== 'string' || !EMAIL_PATTERN.test(email.trim())) {
    return fail(res, 400, 'Enter a valid email address.');
  }
  if (typeof password !== 'string' || password.length < 8 || password.length > 72) {
    return fail(res, 400, 'Password must be between 8 and 72 characters.');
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword });
    res.status(201).json({ status: 1, result: publicUser(user) });
  } catch (err) {
    if (err.code === 11000) return fail(res, 409, 'This email is already registered.');
    console.error(err);
    fail(res, 500, 'Something went wrong. Please try again.');
  }
});

app.post('/login', loginLimiter, async (req, res) => {
  const { email, password } = req.body || {};
  if (typeof email !== 'string' || typeof password !== 'string') {
    return fail(res, 400, 'Enter your email and password.');
  }

  try {
    const user = await User.findOne({ email: email.trim().toLowerCase() });
    const matches = await bcrypt.compare(password, user ? user.password : DUMMY_HASH);
    if (!user || !matches) return fail(res, 401, 'Invalid email or password.');

    const token = jwt.sign({ sub: String(user._id) }, jwtSecret, { expiresIn: '7d' });
    res.json({ status: 1, token, user: publicUser(user) });
  } catch (err) {
    console.error(err);
    fail(res, 500, 'Something went wrong. Please try again.');
  }
});

app.post('/orders', orderLimiter, requireAuth, async (req, res) => {
  const { items, address } = req.body || {};

  if (!Array.isArray(items) || items.length === 0 || items.length > 20) {
    return fail(res, 400, 'Your cart is empty.');
  }

  const quantities = new Map();
  for (const item of items) {
    const id = item && item.id;
    const quantity = item && item.quantity;
    if (typeof id !== 'string' || !Object.prototype.hasOwnProperty.call(MENU, id)) {
      return fail(res, 400, 'One of the items is no longer on the menu.');
    }
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
      return fail(res, 400, 'Quantity must be between 1 and 20.');
    }
    quantities.set(id, Math.min((quantities.get(id) || 0) + quantity, 20));
  }

  const a = address || {};
  const cleanAddress = {
    fullName: text(a.fullName, 2, 100),
    phone: typeof a.phone === 'string' && /^\d{10}$/.test(a.phone.trim()) ? a.phone.trim() : null,
    line1: text(a.line1, 5, 200),
    landmark: text(a.landmark || '', 0, 100),
    city: text(a.city, 2, 60),
    state: text(a.state, 2, 60),
    pincode: typeof a.pincode === 'string' && /^\d{6}$/.test(a.pincode.trim()) ? a.pincode.trim() : null,
  };
  if (!cleanAddress.fullName) return fail(res, 400, 'Enter your full name.');
  if (!cleanAddress.phone) return fail(res, 400, 'Enter a 10 digit mobile number.');
  if (!cleanAddress.line1) return fail(res, 400, 'Enter your delivery address.');
  if (!cleanAddress.city) return fail(res, 400, 'Enter your city.');
  if (!cleanAddress.state) return fail(res, 400, 'Enter your state.');
  if (!cleanAddress.pincode) return fail(res, 400, 'Enter a 6 digit pin code.');

  const lines = [...quantities].map(([menuId, quantity]) => ({
    menuId,
    name: MENU[menuId].name,
    price: MENU[menuId].price,
    quantity,
  }));
  const total = lines.reduce((sum, line) => sum + line.price * line.quantity, 0);

  try {
    const order = await Order.create({
      user: req.userId,
      items: lines,
      total,
      address: cleanAddress,
      paymentMethod: 'Cash on Delivery',
    });
    res.status(201).json({ status: 1, result: publicOrder(order) });
  } catch (err) {
    console.error(err);
    fail(res, 500, 'Could not place your order. Please try again.');
  }
});

app.get('/orders', orderLimiter, requireAuth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.userId }).sort({ createdAt: -1 }).limit(50);
    res.json({ status: 1, result: orders.map(publicOrder) });
  } catch (err) {
    console.error(err);
    fail(res, 500, 'Could not load your orders. Please try again.');
  }
});

app.use((req, res) => fail(res, 404, 'Not found.'));

// Handles malformed JSON bodies and any other error with a JSON response
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') return fail(res, 400, 'Invalid request.');
  if (err.type === 'entity.too.large') return fail(res, 413, 'Request is too large.');
  console.error(err);
  return fail(res, 500, 'Something went wrong. Please try again.');
});

mongoose
  .connect(mongoUri)
  .then(() => {
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  })
  .catch((err) => {
    console.error('Could not connect to MongoDB:', err.message);
    process.exit(1);
  });
