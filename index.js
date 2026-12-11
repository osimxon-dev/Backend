const dns = require("dns")
dns.setServers(["8.8.8.8", "1.1.1.1"])
const express = require("express");
const cors = require("cors");
const { connect } = require("mongoose")
const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");
require("dotenv").config();


const app = express()
app.use(express.json())
app.use(cors({
    origin: ["http://localhost:3000", "https://localhost:3001"]
}))

async function connectToDB() {
    try{
        await connect(process.env.MONGO_URL)
        console.log("MongoDB connected successfully")
    }catch (error) {
        console.error("MongoDB connect failed", error.message)
    }
}

connectToDB()

const { users } = require("./routes/userRoute")
app.use("/users", users)

const { cars } = require("./routes/carRoute")
app.use("/cars", cars)

const { houses } = require("./routes/houseRoute")
app.use("/houses", houses)

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`)
    console.log(`Swagger docs at http://localhost:${PORT}/api-docs`)
})

const { edus } = require("./routes/eduRoute")
app.use("/edus", edus)

const PORT_EDU = process.env.PORT || 3000

const swaggerOptions = {
    swaggerDefinition: {
        openapi: "3.0.0",
        info: {
            title: "Express API with Swagger",
            version: "1.0.0",
            description: "API documentation using Swagger",
        },
        server: [
            {
                url:"http://localhost:3000",
            },
        ],
    },
    apis: [__dirname + "/routes/*.js"],
}

const swaggerDocs = swaggerJsdoc(swaggerOptions)
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs))

