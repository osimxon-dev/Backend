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

const { validateSchema } = require("../middleware/validateSchema")

cars.post("/addCar", validateSchema(carValidationSchema), createCar)
cars.get("/getCars", getCars)
cars.get("/getCarById/:id", getCarById)
cars.put("/updateCar/:id", validateSchema(updateCarValidationSchema), updateCar)
cars.delete("/deleteCar/:id", deleteCar)
cars.get("/searchCar", searchCar)

module.exports = { cars }
