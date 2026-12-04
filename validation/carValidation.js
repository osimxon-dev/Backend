const Joi = require("joi");

const carTypeValues = ["sedan", "suv", "hatchback", "coupe", "pickup"];
const maxYearMachine = new Date().getFullYear() + 1;

const carValidationSchema = Joi.object({
    title: Joi.string().trim().min(3).max(100).required(),
    model: Joi.string().trim().min(1).max(100).required(),
    description: Joi.string().trim().allow("").max(1000).optional(),
    color: Joi.string().trim().min(1).required(),
    horsePower: Joi.number().min(1).required(),
    carType: Joi.string().valid(...carTypeValues).required(),
    charging: Joi.string().trim().allow("").optional(),
    weight: Joi.number().min(1).required(),
    gasoline: Joi.string().trim().min(1).required(),
    yearMachine: Joi.number().integer().min(1900).max(maxYearMachine).required(),
    price: Joi.number().min(0).required()
});

const updateCarValidationSchema = Joi.object({
    title: Joi.string().trim().min(3).max(100).optional(),
    model: Joi.string().trim().min(1).max(100).optional(),
    description: Joi.string().trim().allow("").max(1000).optional(),
    color: Joi.string().trim().min(1).optional(),
    horsePower: Joi.number().min(1).optional(),
    carType: Joi.string().valid(...carTypeValues).optional(),
    charging: Joi.string().trim().allow("").optional(),
    weight: Joi.number().min(1).optional(),
    gasoline: Joi.string().trim().min(1).optional(),
    yearMachine: Joi.number().integer().min(1900).max(maxYearMachine).optional(),
    price: Joi.number().min(0).optional()
}).min(1);

module.exports = {
    carValidationSchema,
    updateCarValidationSchema
};
