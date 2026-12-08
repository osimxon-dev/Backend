const { Router } = require("express")
const edus = Router()

const { postRegister, getEdus, deleteEdu, getEduById, updateEdu, searchEdu } = require("../controllers/edu.controller")

const {
    eduValidationSchema,
    updateEduValidationSchema
} = require("../validation/eduValidation")

const { validateSchema } = require("../middleware/validateSchema")

edus.post("/register", validateSchema(eduValidationSchema), postRegister)
edus.get("/getEdus", getEdus)
edus.delete("/deleteEdu/:id", deleteEdu)
edus.get("/getEduById/:id", getEduById)
edus.put("/updateEdu/:id", validateSchema(updateEduValidationSchema), updateEdu)
edus.get("/searchEdu", searchEdu)

module.exports = { edus }