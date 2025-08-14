
const express = require('express');
const app = express();

// Add JSON body parser middleware
app.use(express.json());

app.get('/', (req, res) => {
	res.send('Server is running!');
});

module.exports = app;
