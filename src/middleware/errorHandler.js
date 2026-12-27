function errorHandler(err, req, res, next) {
    if (res.headersSent) {
        return next(err);
    }

    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({
            error: {
                status: 400,
                message: 'Invalid JSON',
                requestId: req.id
            }
        });
    }

    const status = err.status || 500;

    if (status >= 500) {
        console.error(err.stack);
    }

    res.status(status).json({
        error: {
            status: status,
            message: status >= 500
                ? 'Internal Server Error'
                : err.message,
            ...(err.details ? { details: err.details } : {}),
            requestId: req.id
        }
    });
}

module.exports = errorHandler;