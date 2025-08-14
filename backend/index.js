require('dotenv').config();

const express = require('express');
const cors = require('cors');
const session = require('express-session');
const passport = require('passport');
const GitHubStrategy = require('passport-github2').Strategy;

const app = require('./server'); // Assuming server.js is the main entry

// ✅ Body parser
app.use(express.json());

// ✅ Enable CORS for frontend
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

// ✅ Session and passport setup
app.use(session({ secret: 'your_secret_key', resave: false, saveUninitialized: false }));
app.use(passport.initialize());
app.use(passport.session());

passport.serializeUser((user, done) => {
  done(null, user);
});
passport.deserializeUser((obj, done) => {
  done(null, obj);
});

passport.use(new GitHubStrategy({
  clientID: process.env.GITHUB_CLIENT_ID,
  clientSecret: process.env.GITHUB_CLIENT_SECRET,
  callbackURL: process.env.GITHUB_CALLBACK_URL
}, (accessToken, refreshToken, profile, done) => {
  profile.accessToken = accessToken;
  return done(null, profile);
}));

// ✅ Routes
const authRoutes = require('./routes/authRoutes');
app.use('/auth', authRoutes);

const githubRoutes = require('./routes/githubRoutes');
app.use('/api/github', githubRoutes);

const repoContentRoutes = require('./routes/repoContentRoutes');
app.use('/api/repo', repoContentRoutes);

const testSummaryRoutes = require('./routes/testSummaryRoutes');
app.use('/api/test-summary', testSummaryRoutes); // ✅ no conflict now

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
