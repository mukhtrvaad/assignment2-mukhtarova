const express = require('express');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        name: 'Expenses API',
        version: '2.0.0'
    });
});

module.exports = app;