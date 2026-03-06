import express from 'express'
import { doctorEditMeController, doctorGetMeController, userEditMeController, userGetMeController } from '../controllers/users.controller.js'
import { authDoctorCheck, authUserCheck } from '../middlewares/authen.middleware.js'

const usersRouter = express.Router()

usersRouter.get('/users/me', authUserCheck, userGetMeController)

usersRouter.put('/users/me', authUserCheck, userEditMeController)

usersRouter.get('/doctors/me', authDoctorCheck, doctorGetMeController)

usersRouter.put('/doctors/me', authDoctorCheck, doctorEditMeController)

export default usersRouter