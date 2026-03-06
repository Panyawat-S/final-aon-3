import "dotenv/config"
import express from 'express'
import authRouter from './routes/auth.route.js'
import errHandler from './middlewares/errHandler.js'
import usersRouter from "./routes/users.route.js"
import recordsRouter from "./routes/health-records.route.js"

const app = express()
const PORT = process.env.PORT

app.use(express.json())

app.use('/auth', authRouter)

app.use('/users', usersRouter)

app.use('/records', recordsRouter)

app.use(errHandler)

app.listen(PORT, (req, res) => {
    console.log(`Server is running at http://localhost:${PORT}`)
})