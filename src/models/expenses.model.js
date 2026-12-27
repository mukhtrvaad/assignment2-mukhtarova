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

module.exports = {
    findAll,
    findById,
    create,
    update,
    remove
};