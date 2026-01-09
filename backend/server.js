require("dotenv").config(); // 👈 TOP pe hona chahiye

const express = require("express");
const cors = require("cors");
const weatherRoutes = require("./routes/weather");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/weather", weatherRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
