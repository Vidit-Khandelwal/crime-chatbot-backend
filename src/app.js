import express from "express"
import morgan from "morgan"
import cookieParser from "cookie-parser"
import authRouter from "../src/routes/auth.route.js"
import complaintRouter from "../src/routes/complaint.route.js"

const app = express();

app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(cookieParser())
app.use(morgan("dev"));

app.use('/auth', authRouter);
app.use('/complaints', complaintRouter);

export { app }