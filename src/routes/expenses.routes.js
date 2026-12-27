const express = require('express');
const controller = require('../controllers/expenses.controller');
const validate = require('../middleware/validate');
const methodNotAllowed = require('../middleware/methodNotAllowed');

const router = express.Router();

router.route('/')
    .get(controller.getAll)
    .post(validate, controller.create)
    .all(methodNotAllowed(['GET', 'HEAD', 'POST']));

router.route('/:id')
    .get(controller.getOne)
    .put(validate, controller.update)
    .patch(validate, controller.update)
    .delete(controller.remove)
    .all(methodNotAllowed(['GET', 'HEAD', 'PUT', 'PATCH', 'DELETE']));

module.exports = router;