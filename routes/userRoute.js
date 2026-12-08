const { Router } = require("express")
const users = Router()

const { postRegister, getUsers, getUsersBydId, deleteUser, updateUser, searchUser, postLogin } = require("../controllers/users.controller")

const {
    registerValidationSchema,
    updateUserValidationSchema
} = require("../validation/userValidation")

const { validateSchema } = require("../middleware/validateSchema")

users.post("/register", validateSchema(registerValidationSchema), postRegister)
users.get("/getUsers", getUsers)
users.get("/getUsers/:id", getUsersBydId)
users.delete("/deleteUser/:id", deleteUser)
users.put("/updateUser/:id", validateSchema(updateUserValidationSchema), updateUser)
users.get("/searchUser", searchUser)
users.post("/postLogin", postLogin)


module.exports = { users }
