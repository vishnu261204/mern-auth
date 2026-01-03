import express from "express";
import cors from "cors";
import 'dotenv/config';
import cookieParser from "cookie-parser";
import connectDB from './config/mongodb.js';
import authRouter from './routes/authRoutes.js';
import userRouter from "./routes/userRoutes.js";

const app = express()




app.use((req, res, next) => {
    const origin = req.headers.origin;

    if (origin === "https://authifyr.web.app" ||
        origin === "https://authifyr.firebaseapp.com" ||
        origin === "http://localhost:5173" ||
        origin === "http://localhost:3000") {
        res.setHeader("Access-Control-Allow-Origin", origin);
    }

    res.setHeader("Access-Control-Allow-Credentials", "true");
    res.setHeader(
        "Access-Control-Allow-Headers",
        "Origin, Content-Type, Accept, Authorization"
    );
    res.setHeader(
        "Access-Control-Allow-Methods",
        "GET, POST, PUT, PATCH, DELETE, OPTIONS"
    );

    // 🔥 CRITICAL: stop preflight here
    if (req.method === "OPTIONS") {
        return res.status(204).end();
    }

    next();
});

app.use(express.json());
app.use(cookieParser());
const port = process.env.X_ZOHO_CATALYST_LISTEN_PORT || 5000
connectDB()
// endpoints
app.get('/', (req, res) => res.send('Hello World'));
app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);

module.exports = app;