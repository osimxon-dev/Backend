const { Router } = require("express")
const cars = Router()

const {
    createCar,
    getCars,
    getCarById,
    updateCar,
    deleteCar,
    searchCar,
} = require("../controllers/car.controller")

const {
    carValidationSchema,
    updateCarValidationSchema
} = require("../validation/carValidation")

const validateSchema = (schema) => (req, res, next) => {
    const { error, value } = schema.validate(req.body, { abortEarly: false })
    if (error) {
        return res.status(400).json({
            success: false,
            message: error.details.map((detail) => detail.message).join(", "),
        })
    }
    req.body = value
    next()
}

cars.post("/addCar", validateSchema(carValidationSchema), createCar)
cars.get("/getCars", getCars)
cars.get("/getCarById/:id", getCarById)
cars.put("/updateCar/:id", validateSchema(updateCarValidationSchema), updateCar)
cars.delete("/deleteCar/:id", deleteCar)
cars.get("/searchCar", searchCar)

module.exports = { cars }
