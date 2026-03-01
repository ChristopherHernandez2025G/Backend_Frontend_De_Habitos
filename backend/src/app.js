const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const habitRoutes = require("./routes/habits.routes");
const app = express();

connectDB();


app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
    res.send("API Habitos funcionando");
});

app.use("/api/habits", habitRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});