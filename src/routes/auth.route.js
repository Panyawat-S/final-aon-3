import express from 'express'
import { registerDoctorController, registerUserController, loginDoctorController, loginUserController } from '../controllers/auth.controller.js'

const authRouter = express.Router()

authRouter.post('/register/doctor', registerDoctorController)
authRouter.post('/register/user', registerUserController)
authRouter.post('/login/doctor', loginDoctorController)
authRouter.post('/login/user', loginUserController)

export default authRouter