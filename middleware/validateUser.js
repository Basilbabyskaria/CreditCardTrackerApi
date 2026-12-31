import jwt, { decode } from "jsonwebtoken";
import { AppError } from "../middleware/errorHandler.js";

const validateUser = (req, res, next) => {
  const token = req.headers.authorization.split(" ")[1];
  jwt.verify(token, process.env.JWT_SECRET, (err, decode) => {
    if (err) {
      throw new AppError("Invalid Token", 400);
    }
    console.log(decode);
    req.user = decode.username;
    next();
  });
  if(!token){
    throw new AppError("User isnot autherized or Validation Token is Missing",400);
    
  }
};

export default validateUser;
