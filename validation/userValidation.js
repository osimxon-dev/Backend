const Joi = require("joi")

const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]).{8,}$/

const registerValidationSchema = Joi.object({
    username: Joi.string().required().trim().min(3).max(30),
    password: Joi.string().required().min(8).max(30).pattern(passwordPattern),

    firstname: Joi.string().allow("").optional(),
    lastname: Joi.string().allow("").optional(),
    birthday: Joi.string().optional(),
    jinsi: Joi.string().valid("male", "female").optional(),
    address: Joi.string().allow("").optional(),
    phone: Joi.string().pattern(/^\+998\d{9}$/).optional(),
    car_id: Joi.string().length(24).hex().optional(),
    house_id: Joi.string().length(24).hex().optional(),
    edu_id: Joi.string().length(24).hex().optional(),
})

const updateUserValidationSchema = Joi.object({
    username: Joi.string().trim().min(3).max(30).optional(),
    password: Joi.string().min(8).max(30).pattern(passwordPattern).optional(),
    address: Joi.string().allow("").optional(),
    phone: Joi.string().pattern(/^\+998\d{9}$/).optional(),
    car_id: Joi.string().length(24).hex().optional(),
    house_id: Joi.string().length(24).hex().optional(),
    edu_id: Joi.string().length(24).hex().optional(),
})

module.exports = {
    registerValidationSchema,
    updateUserValidationSchema
}
