const { Router } = require("express")
const users = Router()

const { postRegister, getUsers, getUsersBydId, deleteUser, updateUser, searchUser, postLogin } = require("../controllers/users.controller")

const {
    registerValidationSchema,
    updateUserValidationSchema
} = require("../validation/userValidation")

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

users.post("/register", validateSchema(registerValidationSchema), postRegister)
users.get("/getUsers", getUsers)
users.get("/getUsers/:id", getUsersBydId)
users.delete("/deleteUser/:id", deleteUser)
users.put("/updateUser/:id", validateSchema(updateUserValidationSchema), updateUser)
users.get("/searchUser", searchUser)
users.post("/postLogin", postLogin)


module.exports = { users }
