const model = require('../models/expenses.model');

async function getAll(req, res) {
    const expenses = await model.findAll(req.query.category);

    res.json({
        count: expenses.length,
        data: expenses
    });
}

async function getOne(req, res) {
    const expense = await model.findById(req.params.id);

    if (!expense) {
        return res.status(404).json({
            error: {
                status: 404,
                message: 'Expense not found'
            }
        });
    }

    res.json({ data: expense });
}

async function create(req, res) {
    const expense = await model.create(req.body);

    res.set('Location', `/api/expenses/${expense.id}`);
    res.status(201).json({ data: expense });
}

async function update(req, res) {
    const expense = await model.update(
        req.params.id,
        req.body,
        req.method === 'PATCH'
    );

    if (!expense) {
        return res.status(404).json({
            error: {
                status: 404,
                message: 'Expense not found'
            }
        });
    }

    res.json({ data: expense });
}

async function remove(req, res) {
    const deleted = await model.remove(req.params.id);

    if (!deleted) {
        return res.status(404).json({
            error: {
                status: 404,
                message: 'Expense not found'
            }
        });
    }

    res.status(204).end();
}

module.exports = {
    getAll,
    getOne,
    create,
    update,
    remove
};