const express = require("express");
const { globalErrorhandaler } = require("./helpers/globalErrorHandler");
const app = express();

/** Middlewares */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


/** Routes */
app.use("/api/v1", require("./routes/index.api"));

app.use(globalErrorhandaler);


module.exports = { app };
