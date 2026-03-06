import express from "express"
import { authUserCheck } from "../middlewares/authen.middleware.js"
import { deleteRecordsController, getRecordsController, postRecordsController } from "../controllers/health-records.controller.js"


const recordsRouter = express.Router()

recordsRouter.post("/health-records", authUserCheck, postRecordsController)
recordsRouter.get("/health-records", authUserCheck, getRecordsController)
recordsRouter.get("/health-records/:id", authUserCheck)
recordsRouter.put("/health-records/:id",authUserCheck)
recordsRouter.delete("/health-records/:id",authUserCheck, deleteRecordsController)

export default recordsRouter