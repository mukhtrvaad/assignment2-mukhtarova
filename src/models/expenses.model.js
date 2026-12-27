const fs = require('fs/promises');
const path = require('path');
const crypto = require('crypto');

const FILE = path.join(__dirname, '../../data/expenses.json');

async function readAll() {
    const text = await fs.readFile(FILE, 'utf-8');
    return JSON.parse(text);
}

async function writeAll(records) {
    await fs.writeFile(FILE, JSON.stringify(records, null, 2));
}

async function findAll(category) {
    const records = await readAll();

    if (category) {
        return records.filter(expense =>
            expense.category.toLowerCase() === category.toLowerCase()
        );
    }

    return records;
}

async function findById(id) {
    const records = await readAll();
    return records.find(expense => expense.id === id);
}

async function create(data) {
    const records = await readAll();
    const now = new Date().toISOString();

    const expense = {
        id: crypto.randomUUID(),
        ...data,
        createdAt: now,
        updatedAt: now
    };

    records.push(expense);
    await writeAll(records);

    return expense;
}

async function update(id, data, partial) {
    const records = await readAll();
    const index = records.findIndex(expense => expense.id === id);

    if (index === -1) {
        return null;
    }

    const old = records[index];

    records[index] = {
        ...(partial ? old : {}),
        ...data,
        id: old.id,
        createdAt: old.createdAt,
        updatedAt: new Date().toISOString()
    };

    await writeAll(records);
    return records[index];
}

async function remove(id) {
    const records = await readAll();
    const index = records.findIndex(expense => expense.id === id);

    if (index === -1) {
        return false;
    }

    records.splice(index, 1);
    await writeAll(records);

    return true;
}

function isValidDate(value) {
    if (typeof value !== 'string') {
        return false;
    }

    const date = new Date(value);

    return !isNaN(date.getTime()) &&
        date.toISOString().slice(0, 10) === value;
}

function validate(body, partial) {
    const errors = [];
    const data = {};

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return {
            errors: ['Body must be an object'],
            data
        };
    }

    if (body.description !== undefined) {
        if (typeof body.description === 'string' && body.description.trim() !== '') {
            data.description = body.description;
        } else {
            errors.push('description must be a non-empty string');
        }
    } else if (!partial) {
        errors.push('description is required');
    }

    if (body.amount !== undefined) {
        if (typeof body.amount === 'number' && body.amount > 0 && Number.isFinite(body.amount)) {
            data.amount = body.amount;
        } else {
            errors.push('amount must be greater than 0');
        }
    } else if (!partial) {
        errors.push('amount is required');
    }

    if (body.category !== undefined) {
        if (typeof body.category === 'string' && body.category.trim() !== '') {
            data.category = body.category;
        } else {
            errors.push('category must be a non-empty string');
        }
    } else if (!partial) {
        errors.push('category is required');
    }

    if (body.date !== undefined) {
        if (isValidDate(body.date)) {
            data.date = body.date;
        } else {
            errors.push('date must be YYYY-MM-DD');
        }
    }

    return { errors, data };
}

module.exports = {
    findAll,
    findById,
    create,
    update,
    remove,
    validate
};