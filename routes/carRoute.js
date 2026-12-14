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

/**
 * @swagger
 * tags:
 *   name: Cars
 *   description: Mashinalarni boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /cars/addCar:
 *   post:
 *     summary: Yangi mashina qo'shish
 *     tags: [Cars]
 *     description: Yangi mashinani yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - model
 *               - color
 *               - horsePower
 *               - carType
 *               - weight
 *               - gasoline
 *               - yearMachine
 *               - price
 *             properties:
 *               title:
 *                 type: string
 *                 description: Mashinaning nomi (3-100 belgi)
 *               model:
 *                 type: string
 *                 description: Mashinaning modeli
 *               description:
 *                 type: string
 *                 description: Mashina haqida qo'shimcha ma'lumot
 *               color:
 *                 type: string
 *                 description: Mashinaning rangi
 *               horsePower:
 *                 type: number
 *                 description: Mashinaning ot kuchi
 *               carType:
 *                 type: string
 *                 enum: [sedan, suv, hatchback, coupe, pickup]
 *                 description: Mashinaning turi
 *               charging:
 *                 type: string
 *                 description: Mashinani quvvatlash turi
 *               weight:
 *                 type: number
 *                 description: Mashinaning og'irligi
 *               gasoline:
 *                 type: string
 *                 description: Mashinada ishlatiladigan yoqilg'i
 *               yearMachine:
 *                 type: integer
 *                 description: Mashina ishlab chiqarilgan yil (1900 - joriy yil + 1)
 *               price:
 *                 type: number
 *                 description: Mashinaning narxi
 *     responses:
 *       '201':
 *         description: Mashina muvaffaqiyatli qo'shildi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '500':
 *         description: Ichki server xatosi
 */

cars.post("/addCar", createCar)

/**
 * @swagger
 * /cars/getCars:
 *   get:
 *     summary: Barcha mashinalarni olish
 *     tags: [Cars]
 *     description: Barcha mashinalar ro'yxatini olish
 *     responses:
 *       '200':
 *         description: Mashinalar ro'yxati muvaffaqiyatli qaytarildi
 *       '500':
 *         description: Ichki server xatosi
 */

cars.get("/getCars", getCars)

/**
 * @swagger
 * /cars/getCarById/{id}:
 *   get:
 *     summary: Mashinani ID bo'yicha olish
 *     tags: [Cars]
 *     description: Mashinani ID bo'yicha olish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Mashinani olish uchun ID
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Mashina muvaffaqiyatli qaytarildi
 *       '400':
 *         description: Noto'g'ri mashina ID si
 *       '404':
 *         description: Mashina topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */

cars.get("/getCarById/:id", getCarById)

/**
 * @swagger
 * /cars/updateCar/{id}:
 *   put:
 *     summary: Mashinani yangilash
 *     tags: [Cars]
 *     description: Mashina ma'lumotlarini yangilash (kamida bitta maydon yuborilishi kerak)
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Yangilanadigan mashinaning ID si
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
 *               title:
 *                 type: string
 *                 description: Yangi nom
 *               model:
 *                 type: string
 *                 description: Yangi model
 *               description:
 *                 type: string
 *                 description: Yangi tavsif
 *               color:
 *                 type: string
 *                 description: Yangi rang
 *               horsePower:
 *                 type: number
 *                 description: Yangi ot kuchi
 *               carType:
 *                 type: string
 *                 enum: [sedan, suv, hatchback, coupe, pickup]
 *                 description: Yangi tur
 *               charging:
 *                 type: string
 *                 description: Yangi quvvatlash turi
 *               weight:
 *                 type: number
 *                 description: Yangi og'irlik
 *               gasoline:
 *                 type: string
 *                 description: Yangi yoqilg'i
 *               yearMachine:
 *                 type: integer
 *                 description: Yangi ishlab chiqarilgan yil
 *               price:
 *                 type: number
 *                 description: Yangi narx
 *     responses:
 *       '200':
 *         description: Mashina muvaffaqiyatli yangilandi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '404':
 *         description: Mashina topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */

cars.put("/updateCar/:id", updateCar)

/**
 * @swagger
 * /cars/deleteCar/{id}:
 *   delete:
 *     summary: Mashinani ID bo'yicha o'chirish
 *     tags: [Cars]
 *     description: Berilgan ID ga ega mashinani o'chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: O'chiriladigan mashinaning ID si
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Mashina muvaffaqiyatli o'chirildi
 *       '400':
 *         description: Noto'g'ri mashina ID si
 *       '404':
 *         description: Mashina topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */

cars.delete("/deleteCar/:id", deleteCar)

/**
 * @swagger
 * /cars/searchCar:
 *   get:
 *     summary: Mashinalarni qidirish
 *     tags: [Cars]
 *     description: Mashinalarni nomi, modeli, rangi yoki turi bo'yicha qidirish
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

cars.get("/searchCar", searchCar)

module.exports = { cars }
