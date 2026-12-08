const Joi = require("joi");

const houseValidationSchema = Joi.object({
    region: Joi.string().trim().min(2).max(100).required(),
    city: Joi.string().trim().min(2).max(100).required(),
    house_number: Joi.number().integer().min(1).required(),
    street: Joi.string().trim().min(2).max(150).required(),
    family_members: Joi.number().integer().min(1).max(100).required(),
    location: Joi.string().trim().min(2).max(300).required()
});

const updateHouseValidationSchema = Joi.object({
    region: Joi.string().trim().min(2).max(100).optional(),
    city: Joi.string().trim().min(2).max(100).optional(),
    house_number: Joi.number().integer().min(1).optional(),
    street: Joi.string().trim().min(2).max(150).optional(),
    family_members: Joi.number().integer().min(1).max(100).optional(),
    location: Joi.string().trim().min(2).max(300).optional()
}).min(1);

module.exports = {
    houseValidationSchema,
    updateHouseValidationSchema
};
