import { AppError } from "../middleware/errorHandler.js";
import userModel from "../models/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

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

const loginUser = async (req, res) => {
  const { email, password } = req.body;
  const user = await userModel.findOne({ email }).select("+password");
  if (user && (await bcrypt.compare(password, user.password))) {
    const accessToken = jwt.sign(
      {
        currentUser: {
          username: user.username,
          email: user.email,
          id: user._id,
        },
      },
      process.env.JWT_SECRET,
      { expiresIn: "10m" },
    );
    return res.status(200).json({ token: accessToken });
  } else {
    throw new AppError("Wrong Password Or User is not Registered", 401);
  }
};

const currentUser =  (req, res) => {
    const {user,email} = req
 return res.status(200).json({
    username:user,
    email:email
 });
};

export { registerUser, loginUser, currentUser };
