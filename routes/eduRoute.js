const { Router } = require("express")
const edus = Router()

const { postRegister, getEdus, deleteEdu, getEduById, updateEdu, searchEdu } = require("../controllers/edu.controller")

const {
    eduValidationSchema,
    updateEduValidationSchema
} = require("../validation/eduValidation")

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

edus.post("/register", validateSchema(eduValidationSchema), postRegister)
edus.get("/getEdus", getEdus)
edus.delete("/deleteEdu/:id", deleteEdu)
edus.get("/getEduById/:id", getEduById)
edus.put("/updateEdu/:id", validateSchema(updateEduValidationSchema), updateEdu)
edus.get("/searchEdu", searchEdu)

module.exports = { edus }