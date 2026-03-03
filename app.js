import dotenv      from 'dotenv';
dotenv.config();

import express         from 'express';
import bodyParser      from 'body-parser';
import session         from 'express-session';
import memorystore     from 'memorystore';
import path            from 'path';
import { fileURLToPath } from 'url';

import bookRoutes    from './routes/bookRoutes.js';
import commentRoutes from './routes/commentRoutes.js';
import adminRoutes   from './routes/adminRoutes.js';

const app  = express();
const PORT = process.env.PORT || 5600;

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

const MemoryStore = memorystore(session);

// MIDDLEWARE
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// VIEW ENGINE
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// TEMPORARY DEBUG ROUTE
app.get('/test', (req, res) => {
  res.send('Server is working');
});

// SESSION
app.use(session({
  store: new MemoryStore({
    checkPeriod: 86400000   // clear expired sessions every 24hrs
  }),
  secret:            process.env.SESSION_SECRET,
  resave:            false,
  saveUninitialized: false,
  cookie: {
    secure:  false,
    maxAge:  86400000       // 24 hours
  }
}));

// MAKE SESSION AVAILABLE IN ALL EJS VIEWS
app.use((req, res, next) => {
  res.locals.isAdmin = req.session.isAdmin || false;  // 👈 back to false
  next();
});

// ROUTES
app.use('/admin',    adminRoutes);
app.use('/comments', commentRoutes);
app.use('/',         bookRoutes);

// 404
app.use((req, res) => {
  res.status(404).render('error', { message: 'Page not found' });
});

// START SERVER
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});