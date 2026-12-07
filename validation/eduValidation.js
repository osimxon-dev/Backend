const Joi = require("joi");

const eduValidationSchema = Joi.object({
    city: Joi.string().trim().min(2).max(50).required(),
    street: Joi.string().trim().min(2).max(100).required(),
    center_name: Joi.string().trim().min(2).max(100).required(),
    branch: Joi.string().trim().allow("").max(100).optional(),
    rating: Joi.number().min(0).max(5).optional()
});

const updateEduValidationSchema = Joi.object({
    city: Joi.string().trim().min(2).max(50).optional(),
    street: Joi.string().trim().min(2).max(100).optional(),
    center_name: Joi.string().trim().min(2).max(100).optional(),
    branch: Joi.string().trim().allow("").max(100).optional(),
    rating: Joi.number().min(0).max(5).optional()
}).min(1);

module.exports = {
    eduValidationSchema,
    updateEduValidationSchema
};
