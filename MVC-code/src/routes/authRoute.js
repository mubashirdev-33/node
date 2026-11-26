import express from 'express'
import { signupController } from '../controller/signupController.js'

const authRoute = express.Router()

authRoute.post("/signup",signupController)

export default authRoute