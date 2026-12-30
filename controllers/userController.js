import { AppError } from "../errorHandler.js";
import userModel from "../models/userModel.js";
import bcrypt from "bcrypt";

const registerUser = async (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    throw new AppError("All Fields are Mandatory", 400);
  }
  const user = await userModel.findOne({ email });
  if (user) {
    throw new AppError("User Allready Registred", 400);
  }
  const hashedPassword = await bcrypt.hash(password, 11);
  const newUser = await userModel.create({
    username,
    email,
    password: hashedPassword,
  });
  if (newUser) {
    return res
      .status(201)
      .json({ id: newUser._id, email, message: "User Created" });
  }
};

const loginUser = (req, res) => {
  const user = userModel.findOne({ email });
  if (!user) {
    throw new AppError("User is not Registered", 401);
  }
  
};

const currentUser = (req, res) => {
  throw new AppError("current", 401);
};

export { registerUser, loginUser, currentUser };
