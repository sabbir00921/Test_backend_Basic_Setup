const express = require("express");
const _ = express.Router();
const userController = require("../../controller/user.controller");

_.route("/create-user").post(userController.createUser);

module.exports = _;
