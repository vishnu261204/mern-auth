import express from "express";
import cors from "cors";
import 'dotenv/config';
import cookieParser from "cookie-parser";
import connectDB from './config/mongodb.js';
import authRouter from './routes/authRoutes.js';
import userRouter from "./routes/userRoutes.js";

const app = express()
const port = process.env.PORT || 5000
connectDB()

const AllowedOrigins = [
    process.env.CLIENT_URL || 'http://localhost:5173',
    'http://localhost:3000',
    'http://127.0.0.1:5173'
];

app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: AllowedOrigins, credentials: true }))
// endpoints
app.get('/', (req, res) => res.send('Hello World'));
app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);

app.listen(port, ()=> console.log(`Server started on PORT:${port}`))