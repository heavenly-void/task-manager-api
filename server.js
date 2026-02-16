import express from "express"
import { PORT } from "./config/index.js"
import authRouter from "./routes/auth.routes.js"
import userRouter from "./routes/user.routes.js"
import taskRouter from "./routes/task.routes.js"

const app = express()

app.use(express.json())
app.use("/auth", authRouter)
app.use("/user", userRouter)
app.use("/tasks", taskRouter)

app.listen(PORT, () => {
  console.log(`server is running in http://localhost:${PORT}`)
})
