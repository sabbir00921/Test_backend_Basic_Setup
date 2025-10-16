const { CustomError } = require("../helpers/customError");
const userModel = require("../model/user.model");

// controller/user.controller.js
exports.createUser = async (req, res, next) => {
  try {
    // Show request body safely

    const userData = await new userModel(req.body).save();

    if (!userData) throw new CustomError(401,"User creat failed")
    return res.status(201).json({
      success: true,
      message: "User created successfully!",
      data: req.body,
    });
  } catch (error) {
    next(error);
  }
};
