const express = require('express');
const expensesRouter = require('./routes/expenses.routes');

const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const methodNotAllowed = require('./middleware/methodNotAllowed');

const app = express();

app.use(requestId);
app.use(logger);
app.use(express.json());

app.route('/')
    .get((req, res) => {
        res.json({
            name: 'Expenses API',
            version: '2.0.0'
        });
    })
    .all(methodNotAllowed(['GET', 'HEAD']));

app.use('/api/expenses', expensesRouter);

app.use(notFound);
app.use(errorHandler);

module.exports = app;