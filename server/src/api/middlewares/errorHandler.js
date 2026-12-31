const parseError = (err) => {
    if (err.name === 'CastError')
        return { statusCode: 400, message: 'Invalid id' };
    if (err.code === 11000)
        return { statusCode: 409, message: 'Value already exists' };
    if (err.name === 'ValidationError')
        return { statusCode: 400, message: err.message };
    if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError')
        return { statusCode: 401, message: 'Invalid or expired token' };
    if (err.name === 'MulterError')
        return { statusCode: 400, message: err.message };

    return { statusCode: err.statusCode || 500, message: err.message };
};

const errorHandler = (err, req, res, next) => {
    const { statusCode, message: errorMessage } = parseError(err);
    const message = statusCode === 500 ? 'Internal server error' : errorMessage;
    if (statusCode === 500) {
        console.error(err);
    }

    res.status(statusCode).json({ success: false, message });
};

module.exports = { errorHandler };