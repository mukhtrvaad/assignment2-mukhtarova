const express = require('express');
const controller = require('../controllers/expenses.controller');
const validate = require('../middleware/validate');

const router = express.Router();

router.route('/')
    .get(controller.getAll)
    .post(validate, controller.create);

router.route('/:id')
    .get(controller.getOne)
    .put(validate, controller.update)
    .patch(validate, controller.update)
    .delete(controller.remove);

module.exports = router;