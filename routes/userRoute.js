const { Router } = require("express")
const users = Router()

const { postRegister, getUsers, getUsersBydId, deleteUser, updateUser, searchUser, postLogin } = require("../controllers/users.controller")

const {
    registerValidationSchema,
    updateUserValidationSchema
} = require("../validation/userValidation")


const { validateSchema } = require("../middleware/validateSchema")

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: Foydalanuvchilarni boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /users/register:
 *   post:
 *     summary: Yangi foydalanuvchini ro'yxatdan o'tkazish
 *     tags: [Users]
 *     description: Yangi foydalanuvchini yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *                 description: Foydalanuvchining yagona username
 *               password:
 *                 type: string
 *                 description: Foydalanuvchi akkaunti uchun parol
 *               firstname:
 *                 type: string
 *                 description: Foydalanuvchining ismi
 *               lastname:
 *                 type: string
 *                 description: Foydalanuvchining familiyasi
 *               birthday:
 *                 type: string
 *                 description: Foydalanuvchining tug'ilgan kuni (YYYY-MM-DD formatda)
 *               gender:
 *                 type: string
 *                 description: Foydalanuvchining jinsi
 *               address:
 *                 type: string
 *                 description: Foydalanuvchining manzili
 *               phone:
 *                 type: string
 *                 description: Foydalanuvchining telefon raqami
 *     responses:
 *       '201':
 *         description: Foydalanuvchi muvaffaqiyatli ro'yxatdan o'tdi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '500':
 *         description: Ichki server xatosi
 */

users.post("/register", validateSchema(registerValidationSchema), postRegister)

/**
 * @swagger
 * /users/getUsers:
 *   get:
 *     summary: Barcha foydalanuvchilarni olish
 *     tags: [Users]
 *     description: Barcha foydalanuvchilar ro'yxatini olish
 *     responses:
 *       '200':
 *         description: Foydalanuvchilar ro'yxati muvaffaqiyatli qaytarildi
 *       '500':
 *         description: Ichki server xatosi
 */

users.get("/getUsers", getUsers);

/**
 * @swagger
 * /users/getUserById/{id}:
 *   get:
 *     summary: Foydalanuvchini ID bo'yicha olish
 *     tags: [Users]
 *     description: Foydalanuvchini ID bo'yicha olish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Foydalanuvchini olish uchun ID
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Foydalanuvchi muvaffaqiyatli qaytarildi
 *       '404':
 *         description: Foydalanuvchi topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */
users.get("/getUserById/:id", getUserById);

users.get("/getUsers/:id", getUsersBydId)
users.delete("/deleteUser/:id", deleteUser)
users.put("/updateUser/:id", validateSchema(updateUserValidationSchema), updateUser)
users.get("/searchUser", searchUser)
users.post("/postLogin", postLogin)



module.exports = { users }
