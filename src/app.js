const express = require('express');
const expensesRouter = require('./routes/expenses.routes');
const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');

const app = express();

app.use(requestId);
app.use(logger);
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        name: 'Expenses API',
        version: '2.0.0'
    });
});

app.use('/api/expenses', expensesRouter);

module.exports = app;