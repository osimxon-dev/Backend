const { House } = require("../model/houseSchema");

const postHouse = async (req, res) => {
  try {
    const {
      region,
      city,
      house_number,
      street,
      family_members,
      location,
    } = req.body;
    const existingHouse = await House.findOne({
      region,
      city,
      street,
      house_number,
    });

    if (existingHouse) {
      return res.status(400).json({
        success: false,
        message: "Bu manzilda uy allaqachon mavjud.",
      });
    } else {
      const newHouse = new House({
        region,
        city,
        house_number,
        street,
        family_members,
        location,
      });
      await newHouse.save();
      return res.status(201).json({
        success: true,
        message: "Uy muvaffaqiyatli qo'shildi.",
      });
    }
  } catch (error) {
    console.log("Xato", error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: Uy qo'shish jarayonida xatolik yuz berdi",
    });
  }
};

const getHouses = async (req, res) => {
  try {
    const houses = await House.find({});
    res.json({
      success: true,
      message: "Barcha uylar ro'yxati olingan.",
      innerData: houses,
    });
  } catch (error) {
    console.error("Error fetching houses:", error);
    res.status(500).json({
      success: false,
      message: "Server xatosi: Uylarni olishda xatolik yuz berdi",
    });
  }
};

const getHouseById = async (req, res) => {
  try {
    const houseId = req.params.id;

    const house = await House.findById(houseId);
    if (!house) {
      return res.status(404).json({ message: "House not found" });
    }
    res.json({ message: "House found", house });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const deleteHouse = async (req, res) => {
  try {
    const houseId = req.params.id;

    const deletedHouse = await House.findByIdAndDelete(houseId);
    if (!deletedHouse) {
      return res.status(404).json({ message: "House not found" });
    }
    res.json({ message: "House deleted successfully", deletedHouse });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const updateHouse = async (req, res) => {
  try {
    const { id } = req.params;
    const { region, city, house_number, street, family_members, location } = req.body;

    const updatedHouse = await House.findByIdAndUpdate(
      id,
      { region, city, house_number, street, family_members, location },
      { returnDocument: "after" }
    );

    if (!updatedHouse) {
      return res.status(404).json({
        success: false,
        message: "House not found!",
      });
    }

    res.json({
      success: true,
      message: "House updated successfully!",
      house: updatedHouse,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const searchHouse = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || typeof query !== "string") {
      return res.status(400).json({ message: "Invalid search query" });
    }

    const result = await House.find({
      $or: [
        { region: { $regex: query, $options: "i" } },
        { city: { $regex: query, $options: "i" } },
        { street: { $regex: query, $options: "i" } },
        { location: { $regex: query, $options: "i" } },
      ],
    });

    if (result.length === 0) {
      return res.json({ message: "Bunday uy topilmadi" });
    }

    res.json(result);
  } catch (error) {
    console.error("Error fetching houses:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = {
  postHouse,
  getHouses,
  getHouseById,
  deleteHouse,
  updateHouse,
  searchHouse,
};
3