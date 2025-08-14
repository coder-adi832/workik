// backend/controllers/authController.js

const passport = require('passport');

exports.githubAuth = passport.authenticate('github', { scope: ['user:email'] });

exports.githubCallback = [
  (req, res, next) => {
    passport.authenticate('github', { failureRedirect: '/', session: false }, (err, user, info) => {
      if (err) {
        console.error('GitHub Auth Error:', err);
        return res.status(500).send('Authentication error: ' + err.message);
      }
      if (!user) {
        console.warn('GitHub Auth Failed:', info);
        return res.status(401).send('Authentication failed.');
      }
      req.logIn(user, (loginErr) => {
        if (loginErr) {
          console.error('Login Error:', loginErr);
          return res.status(500).send('Login error: ' + loginErr.message);
        }
        const redirectUrl = process.env.FRONTEND_URL ? `${process.env.FRONTEND_URL}/repoes` : '/repoes';
        res.redirect(redirectUrl);
      });
    })(req, res, next);
  }
];
