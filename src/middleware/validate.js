const model = require('../models/expenses.model');

function validate(req, res, next) {
    const partial = req.method === 'PATCH';

    const { errors, data } = model.validate(req.body, partial);

    if (errors.length > 0) {
        return res.status(400).json({
            error: {
                status: 400,
                message: 'Validation failed',
                details: errors
            }
        });
    }

    req.body = data;

    next();
}

module.exports = validate;