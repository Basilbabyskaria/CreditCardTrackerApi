import express from 'express'
const userRouter=express.Router()
import {registerUser,loginUser,currentUser} from '../controllers/userController.js'
import validateUser from '../middleware/validateUser.js'

userRouter.route('/register').post(registerUser)
userRouter.route('/login').post(loginUser)
userRouter.route('/currentUser').get(validateUser,currentUser)

export default userRouter