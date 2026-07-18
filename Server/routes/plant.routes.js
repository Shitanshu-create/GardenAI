import express from "express";
import authMiddleware from "../middlewares/auth.middleware.js";
import generatePlantReportController from "../controllers/garden.controller.js";
import plantCareController from "../controllers/plantCare.controller.js";
import chatController from "../controllers/chat.controller.js";
import indoorPlanController from "../controllers/indoorPlan.controller.js";


const plantRouter = express.Router();

plantRouter.post("/", generatePlantReportController);
plantRouter.post("/care", plantCareController);
plantRouter.post("/chat", chatController);
plantRouter.post("/indoor-plan", indoorPlanController);


export default plantRouter;