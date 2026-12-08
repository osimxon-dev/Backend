const { Router } = require("express")
const houses = Router()

const {
    postHouse,
    getHouses,
    getHouseById,
    updateHouse,
    deleteHouse,
    searchHouse,
} = require("../controllers/house.controller")

const {
    houseValidationSchema,
    updateHouseValidationSchema
} = require("../validation/houseValidation")

const { validateSchema } = require("../middleware/validateSchema")

houses.post("/addHouse", validateSchema(houseValidationSchema), postHouse)
houses.get("/getHouses", getHouses)
houses.get("/getHouseById/:id", getHouseById)
houses.put("/updateHouse/:id", validateSchema(updateHouseValidationSchema), updateHouse)
houses.delete("/deleteHouse/:id", deleteHouse)
houses.get("/searchHouse", searchHouse)

module.exports = { houses }
