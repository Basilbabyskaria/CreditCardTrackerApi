import jwt, { decode } from "jsonwebtoken";
import { AppError } from "../middleware/errorHandler.js";

const validateUser = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) {
    throw new AppError(
      "User is not autherized or Validation Token is Missing",
      400,
    );
  }
  jwt.verify(token.split(" ")[1], process.env.JWT_SECRET, (err, decode) => {
    if (err) {
      throw new AppError("Invalid Token", 400);
    }
    req.user = decode.currentUser.username;
    req.email = decode.currentUser.email;
    next();
  });
};

export default validateUser;
