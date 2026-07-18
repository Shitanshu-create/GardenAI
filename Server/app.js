import express from "express";
import authRouter from "./routes/auth.routes.js";
import cors from "cors";
import plantRouter from "./routes/plant.routes.js";
import cookieParser from "cookie-parser";


const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(cookieParser());
app.use(express.json());
app.use("/api/auth", authRouter);
app.use("/api/plantReport", plantRouter);



export default app;