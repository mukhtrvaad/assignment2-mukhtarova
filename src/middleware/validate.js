const model = require('../models/expenses.model');

function validate(req, res, next) {
    const partial = req.method === 'PATCH';

    const { errors, data } = model.validate(req.body, partial);

    if (errors.length > 0) {
        const error = new Error('Validation failed');

        error.status = 400;
        error.details = errors;

        return next(error);
    }

    req.body = data;

    next();
}

module.exports = validate;