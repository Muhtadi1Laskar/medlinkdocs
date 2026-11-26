import express from "express";
import { GetUserProfileController } from "./user.controller.js";
import { verifyJWT } from "../../middleware/jwt-auth.js";


const router = express.Router();

router.get("/profile", verifyJWT, GetUserProfileController);

export default router;
