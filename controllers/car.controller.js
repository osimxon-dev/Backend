const { isValidObjectId } = require("mongoose")
const { Car } = require("../model/carSchema")

const createCar = async (req, res) => {
    try {
        const {
            title,
            model,
            description,
            color,
            horsePower,
            carType,
            charging,
            weight,
            gasoline,
            yearMachine,
            price,
        } = req.body

        const newCar = new Car({
            title,
            model,
            description,
            color,
            horsePower,
            carType,
            charging,
            weight,
            gasoline,
            yearMachine,
            price,
        })

        await newCar.save()

        return res.status(201).json({
            success: true,
            message: "Mashina muvaffaqiyatli qo'shildi",
            data: newCar,
        })
    } catch (error) {
        console.error("Xato", error)
        return res.status(500).json({
            success: false,
            message: "Server xatosi: Mashina qo'shish jarayonida xatolik yuz berdi",
        })
    }
}

const getCars = async (req, res) => {
    try {
        const cars = await Car.find({})

        return res.json({
            success: true,
            message: "Barcha mashinalar ro'yxati olingan",
            innerData: cars,
        })
    } catch (error) {
        console.error("Error fetching cars:", error)
        return res.status(500).json({
            success: false,
            message: "Server xatosi: Mashinalarni olishda xatolik yuz berdi",
        })
    }
}

const getCarById = async (req, res) => {
    try {
        const { id } = req.params

        if (!isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Noto'g'ri mashina ID si",
            })
        }

        const car = await Car.findById(id)

        if (!car) {
            return res.status(404).json({
                success: false,
                message: "Mashina topilmadi",
            })
        }

        return res.json({
            success: true,
            message: "Mashina topildi",
            data: car,
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            success: false,
            message: "Server xatosi: Mashinani olishda xatolik yuz berdi",
        })
    }
}

const updateCar = async (req, res) => {
    try {
        const { id } = req.params

        if (!isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Noto'g'ri mashina ID si",
            })
        }

        const updatedCar = await Car.findByIdAndUpdate(
            id,
            req.body,
            { new: true, runValidators: true }
        )

        if (!updatedCar) {
            return res.status(404).json({
                success: false,
                message: "Mashina topilmadi",
            })
        }

        return res.json({
            success: true,
            message: "Mashina muvaffaqiyatli yangilandi",
            data: updatedCar,
        })
    } catch (error) {
        console.error("Xato", error)
        return res.status(500).json({
            success: false,
            message: "Server xatosi: Mashinani yangilashda xatolik yuz berdi",
        })
    }
}

const deleteCar = async (req, res) => {
    try {
        const { id } = req.params

        if (!isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Noto'g'ri mashina ID si",
            })
        }

        const deletedCar = await Car.findByIdAndDelete(id)

        if (!deletedCar) {
            return res.status(404).json({
                success: false,
                message: "Mashina topilmadi",
            })
        }

        return res.json({
            success: true,
            message: "Mashina muvaffaqiyatli o'chirildi",
            data: deletedCar,
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            success: false,
            message: "Server xatosi: Mashinani o'chirishda xatolik yuz berdi",
        })
    }
}

const searchCar = async (req, res) => {
    try {
        const { query } = req.query

        if (!query || typeof query !== "string") {
            return res.status(400).json({
                success: false,
                message: "Qidiruv matni noto'g'ri",
            })
        }

        const cars = await Car.find({
            $or: [
                { title: { $regex: query, $options: "i" } },
                { model: { $regex: query, $options: "i" } },
                { color: { $regex: query, $options: "i" } },
                { carType: { $regex: query, $options: "i" } },
            ],
        })

        if (cars.length === 0) {
            return res.json({
                success: true,
                message: "Bunday mashina topilmadi",
                innerData: [],
            })
        }

        return res.json({
            success: true,
            message: "Mashinalar topildi",
            innerData: cars,
        })
    } catch (error) {
        console.error("Error fetching cars:", error)
        return res.status(500).json({
            success: false,
            message: "Server xatosi: Qidiruv jarayonida xatolik yuz berdi",
        })
    }
}

module.exports = {
    createCar,
    getCars,
    getCarById,
    updateCar,
    deleteCar,
    searchCar,
}
