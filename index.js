require("dotenv").config();
const express = require("express");
const cors = require("cors");
const routes = require("./Routes/UserRoutes");

const app = express();

app.use(cors({ origin: "*" }));
app.use(express.json()); // body-parser

app.get("/", (req, res) => {
  res.send("Backend is working");
});

app.use("/pages", routes);

// 404 fallback
app.use((req, res) => {
  res.status(404).json({ msg: "Route not found" });
});

const PORT = process.env.PORT || 8888;
app.listen(PORT, () => {
  console.log(`Server is running fine at ${PORT}`);
});
