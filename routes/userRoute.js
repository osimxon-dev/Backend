const { Router } = require("express")
const users = Router()

const { postRegister, getUsers, getUsersBydId, deleteUser, updateUser, searchUser, postLogin } = require("../controllers/users.controller")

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
 *               car_id: 
 *                 type: string
 *                 description: Foydalanuvchining avtomobili uchun ma'lumot
 *               house_id:
 *                 type: string
 *                 description: Foydalanuvchining uyi ID si
 *               edu_id:
 *                 type: string
 *                 description: Foydalanuvchining o'quv markazi ID si
 *     responses:
 *       '201':
 *         description: Foydalanuvchi muvaffaqiyatli ro'yxatdan o'tdi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '500':
 *         description: Ichki server xatosi
 */

users.post("/register", postRegister)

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

users.get("/getUserById/:id", getUsersBydId)
users.get("/getUsers/:id", getUsersBydId)

/**
 * @swagger
 * /users/deleteUser/{id}:
 *   delete:
 *     summary: Delete a user by ID
 *     tags: [Users]
 *     description: Delete a user with the provided ID
 *     parameters:
 *       - in: path
 *         name: id
 *         description: ID of the user to delete
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: User deleted successfully
 *       '404':
 *         description: User not found
 *       '500':
 *         description: Internal server error
 */

users.delete("/deleteUser/:id", deleteUser)

/**
 * @swagger
 * /users/searchUser:
 *   get:
 *     summary: Foydalanuvchilarni qidirish
 *     tags: [Users]
 *     description: Foydalanuvchilarni qidirish (masalan, ism yoki email bo'yicha)
 *     parameters:
 *       - in: query
 *         name: query
 *         description: Qidiruv so'rovi orqali foydalanuvchini izlash
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Qidiruv natijalari muvaffaqiyatli qaytarildi
 *       '404':
 *         description: Foydalanuvchi topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */
users.get("/searchUser", searchUser);

/**
 * @swagger
 * /users/updateUserById/{id}:
 *   put:
 *     summary: Foydalanuvchini yangilash
 *     tags: [Users]
 *     description: Foydalanuvchi ma'lumotlarini yangilash (masalan, username, email, telefon va boshqalar)
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Foydalanuvchini olish uchun ID
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *                 description: Yangi username
 *               password:
 *                 type: string
 *                 description: Yangi parol
 *               lastname:
 *                 type: string
 *                 description: Yangi familiya
 *               address:
 *                 type: string
 *                 description: Yangi manzil
 *               phone:
 *                 type: number
 *                 description: Yangi telefon raqam
 *               car_id:
 *                 type: string
 *                 description: Yangi avtomobil ID si
 *               house_id:
 *                 type: string
 *                 description: Yangi uy ID si
 *               edu_id:
 *                 type: string
 *                 description: Yangi o'quv markazi ID si
 *     responses:
 *       '200':
 *         description: Foydalanuvchi muvaffaqiyatli yangilandi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '404':
 *         description: Foydalanuvchi topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */

users.put("/updateUserById/:id", updateUser);

/**
 * @swagger
 * /users/postLogin:
 *   post:
 *     summary: Foydalanuvchini tizimga kirishi
 *     tags: [Users]
 *     description: Foydalanuvchini kiritilgan ma'lumotlar bilan tizimga kiritish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *                 description: Foydalanuvchining elektron pochta manzili
 *               password:
 *                 type: string
 *                 description: Foydalanuvchining paroli
 *     responses:
 *       '200':
 *         description: Foydalanuvchi muvaffaqiyatli tizimga kirdi
 *       '401':
 *         description: Noto'g'ri ma'lumotlar
 *       '500':
 *         description: Ichki server xatosi
 */

users.post("/postLogin", postLogin)



module.exports = { users }
