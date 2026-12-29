import { AppError } from "../errorHandler.js";

const registerUser = (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    throw new AppError("All Fields are Mandatory", 400);
  }
  return res.status(200).json({"message":"Done"});
};

const loginUser = (req, res) => {
  throw new AppError("login", 400);
};

const currentUser = (req, res) => {
  throw new AppError("current", 401);
};

export { registerUser, loginUser, currentUser };
