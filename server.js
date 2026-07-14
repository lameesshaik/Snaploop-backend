const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const errorHandler = require("./middlewares/errorHandler");

const logger = require("./middlewares/logger");
const authCheck = require("./middlewares/authCheck");

const apiRoutes = require("./routes/apiRoutes");

const app = express();

app.use(express.json());

app.use(helmet());

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(logger);

app.get("/", (req, res) => {
    res.send("SnapLoop Server Running");
});

app.use("/api", authCheck, apiRoutes);

app.use("/uploads", express.static("uploads"));

app.use(errorHandler);

app.listen(3000, () => {
    console.log("Server Started");
});