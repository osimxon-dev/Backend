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

/**
 * @swagger
 * tags:
 *   name: Houses
 *   description: Uylarni boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /houses/addHouse:
 *   post:
 *     summary: Yangi uy qo'shish
 *     tags: [Houses]
 *     description: Yangi uyni yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - region
 *               - city
 *               - house_number
 *               - street
 *               - family_members
 *               - location
 *             properties:
 *               region:
 *                 type: string
 *                 description: Uy joylashgan viloyat
 *               city:
 *                 type: string
 *                 description: Uy joylashgan shahar
 *               house_number:
 *                 type: integer
 *                 description: Uyning raqami
 *               street:
 *                 type: string
 *                 description: Uy joylashgan ko'cha
 *               family_members:
 *                 type: integer
 *                 description: Uyda yashovchi oila a'zolari soni (1-100)
 *               location:
 *                 type: string
 *                 description: Uyning manzili / lokatsiyasi
 *     responses:
 *       '201':
 *         description: Uy muvaffaqiyatli qo'shildi
 *       '400':
 *         description: Bu manzilda uy allaqachon mavjud yoki validatsiya xatosi
 *       '500':
 *         description: Ichki server xatosi
 */

houses.post("/addHouse", postHouse)

/**
 * @swagger
 * /houses/getHouses:
 *   get:
 *     summary: Barcha uylarni olish
 *     tags: [Houses]
 *     description: Barcha uylar ro'yxatini olish
 *     responses:
 *       '200':
 *         description: Uylar ro'yxati muvaffaqiyatli qaytarildi
 *       '500':
 *         description: Ichki server xatosi
 */

houses.get("/getHouses", getHouses)

/**
 * @swagger
 * /houses/getHouseById/{id}:
 *   get:
 *     summary: Uyni ID bo'yicha olish
 *     tags: [Houses]
 *     description: Uyni ID bo'yicha olish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Uyni olish uchun ID
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Uy muvaffaqiyatli qaytarildi
 *       '404':
 *         description: Uy topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */

houses.get("/getHouseById/:id", getHouseById)

/**
 * @swagger
 * /houses/updateHouse/{id}:
 *   put:
 *     summary: Uyni yangilash
 *     tags: [Houses]
 *     description: Uy ma'lumotlarini yangilash (kamida bitta maydon yuborilishi kerak)
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Yangilanadigan uyning ID si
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
 *               region:
 *                 type: string
 *                 description: Yangi viloyat
 *               city:
 *                 type: string
 *                 description: Yangi shahar
 *               house_number:
 *                 type: integer
 *                 description: Yangi uy raqami
 *               street:
 *                 type: string
 *                 description: Yangi ko'cha
 *               family_members:
 *                 type: integer
 *                 description: Yangi oila a'zolari soni
 *               location:
 *                 type: string
 *                 description: Yangi manzil / lokatsiya
 *     responses:
 *       '200':
 *         description: Uy muvaffaqiyatli yangilandi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '404':
 *         description: Uy topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */

houses.put("/updateHouse/:id", updateHouse)

/**
 * @swagger
 * /houses/deleteHouse/{id}:
 *   delete:
 *     summary: Uyni ID bo'yicha o'chirish
 *     tags: [Houses]
 *     description: Berilgan ID ga ega uyni o'chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: O'chiriladigan uyning ID si
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Uy muvaffaqiyatli o'chirildi
 *       '404':
 *         description: Uy topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */

houses.delete("/deleteHouse/:id", deleteHouse)

/**
 * @swagger
 * /houses/searchHouse:
 *   get:
 *     summary: Uylarni qidirish
 *     tags: [Houses]
 *     description: Uylarni viloyat, shahar, ko'cha yoki manzil bo'yicha qidirish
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

houses.get("/searchHouse", searchHouse)

module.exports = { houses }
