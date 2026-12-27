function methodNotAllowed(allowed) {
    return function (req, res, next) {
        res.set('Allow', allowed.join(', '));

        const error = new Error('Method Not Allowed');
        error.status = 405;

        next(error);
    };
}

module.exports = methodNotAllowed;