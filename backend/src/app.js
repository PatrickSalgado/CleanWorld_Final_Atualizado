require('dotenv').config(); // carrega as variáveis do .env
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const userRouter = require("./router/userRouter");
const collectorRouter = require("./router/collectorRouter");
const loginRouter = require("./router/loginRouter");
const registerOrderRouter = require("./router/registerOrderRouter");
const registerVehicleRouter = require("./router/registerVehicleRouter");

const app = express();

// usar a porta do .env, se não tiver usa 8080
const port = process.env.PORT || 8080;

app.use(cors());
app.use(bodyParser.json());

app.get("/", (req, res) => {
    res.send("<h1>CleanWorld</h1>");
});

app.use("/api", userRouter);
app.use("/api", collectorRouter);
app.use("/api", loginRouter);
app.use("/api", registerOrderRouter);
app.use("/api", registerVehicleRouter);

app.listen(port, () => {
    console.log(`Servidor rodando: http://localhost:${port}`);
});