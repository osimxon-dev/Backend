const { Schema, model } = require("mongoose")
const { Car } = require("./carSchema")

const userSchema = new Schema({
    username: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true },
    firstname: { type: String, default: "" },
    lastname: { type: String, default: "" },
    birthday: { type: String},
    gender: { type: String, enum: ["male", "female"], alias: "jinsi" },
    address: { type: String, default: "" },
    phone: { type: String, default: "" },
    car_id: { type: Schema.Types.ObjectId, ref: Car }
})
const User = model("user", userSchema)
module.exports = { User }