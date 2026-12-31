import express from "express";
import dotenv from "dotenv";
import { AppError, handleError } from "./middleware/errorHandler.js";
import userRouter from "./routes/userRoutes.js";
import CardsRouter from "./routes/cardsRoutes.js"
import connectDB from "./config/dbConnect.js";
import validateUser from './middleware/validateUser.js'

dotenv.config();
connectDB();
const app = express({ limit: "1mb" });
const PORT = process.env.PORT || 3001;
app.use(express.json());

app.use("/api/user", userRouter);
app.use("/api/Cards",validateUser,CardsRouter)

app.use((req, res, next) => {
  next(new AppError("Not found", 404));
});
app.use(handleError);

app.listen(PORT, console.log(`Server Listening on Port ${PORT}`));
