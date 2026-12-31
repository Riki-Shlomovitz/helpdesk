const AppError = require('../../shared/utils/AppError');

const validate = (schema) => {
    return (req, res, next) => {
        const { error, value } = schema.validate(req.body ?? {}, { abortEarly: false });
        if (error)
            return next(new AppError(error.message, 400))
        else
            req.body = value;
        next()
    };
};

module.exports = { validate };