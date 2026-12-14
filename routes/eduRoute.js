const { Router } = require("express")
const edus = Router()

const { postRegister, getEdus, deleteEdu, getEduById, updateEdu, searchEdu } = require("../controllers/edu.controller")

/**
 * @swagger
 * tags:
 *   name: Edus
 *   description: O'quv markazlarini boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /edus/register:
 *   post:
 *     summary: Yangi o'quv markazini ro'yxatdan o'tkazish
 *     tags: [Edus]
 *     description: Yangi o'quv markazini yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - city
 *               - street
 *               - center_name
 *             properties:
 *               city:
 *                 type: string
 *                 description: O'quv markazi joylashgan shahar
 *               street:
 *                 type: string
 *                 description: O'quv markazi joylashgan ko'cha
 *               center_name:
 *                 type: string
 *                 description: O'quv markazining nomi (yagona)
 *               branch:
 *                 type: string
 *                 description: O'quv markazining filiali
 *               rating:
 *                 type: number
 *                 description: O'quv markazining reytingi (0-5)
 *     responses:
 *       '201':
 *         description: O'quv markazi muvaffaqiyatli ro'yxatdan o'tdi
 *       '400':
 *         description: Bu nom bilan o'quv markazi allaqachon mavjud yoki validatsiya xatosi
 *       '500':
 *         description: Ichki server xatosi
 */

edus.post("/register", postRegister)

/**
 * @swagger
 * /edus/getEdus:
 *   get:
 *     summary: Barcha o'quv markazlarini olish
 *     tags: [Edus]
 *     description: Barcha o'quv markazlari ro'yxatini olish
 *     responses:
 *       '200':
 *         description: O'quv markazlari ro'yxati muvaffaqiyatli qaytarildi
 *       '500':
 *         description: Ichki server xatosi
 */

edus.get("/getEdus", getEdus)

/**
 * @swagger
 * /edus/deleteEdu/{id}:
 *   delete:
 *     summary: O'quv markazini ID bo'yicha o'chirish
 *     tags: [Edus]
 *     description: Berilgan ID ga ega o'quv markazini o'chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: O'chiriladigan o'quv markazining ID si
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: O'quv markazi muvaffaqiyatli o'chirildi
 *       '404':
 *         description: O'quv markazi topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */

edus.delete("/deleteEdu/:id", deleteEdu)

/**
 * @swagger
 * /edus/getEduById/{id}:
 *   get:
 *     summary: O'quv markazini ID bo'yicha olish
 *     tags: [Edus]
 *     description: O'quv markazini ID bo'yicha olish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: O'quv markazini olish uchun ID
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: O'quv markazi muvaffaqiyatli qaytarildi
 *       '400':
 *         description: O'quv markazi topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */

edus.get("/getEduById/:id", getEduById)

/**
 * @swagger
 * /edus/updateEdu/{id}:
 *   put:
 *     summary: O'quv markazini yangilash
 *     tags: [Edus]
 *     description: O'quv markazi ma'lumotlarini yangilash (kamida bitta maydon yuborilishi kerak)
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Yangilanadigan o'quv markazining ID si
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
 *               city:
 *                 type: string
 *                 description: Yangi shahar
 *               street:
 *                 type: string
 *                 description: Yangi ko'cha
 *               center_name:
 *                 type: string
 *                 description: Yangi markaz nomi
 *               branch:
 *                 type: string
 *                 description: Yangi filial
 *               rating:
 *                 type: number
 *                 description: Yangi reyting (0-5)
 *     responses:
 *       '200':
 *         description: O'quv markazi muvaffaqiyatli yangilandi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '404':
 *         description: O'quv markazi topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */

edus.put("/updateEdu/:id", updateEdu)

/**
 * @swagger
 * /edus/searchEdu:
 *   get:
 *     summary: O'quv markazlarini qidirish
 *     tags: [Edus]
 *     description: O'quv markazlarini shahar, ko'cha yoki nomi bo'yicha qidirish
 *     parameters:
 *       - in: query
 *         name: query
 *         description: Qidiruv matni
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Qidiruv natijalari muvaffaqiyatli qaytarildi
 *       '400':
 *         description: Qidiruv matni noto'g'ri
 *       '500':
 *         description: Ichki server xatosi
 */

edus.get("/searchEdu", searchEdu)

module.exports = { edus }
