import express from "express"
import {markAttendance,getAllAttendance,getMyAttendance} from "../Controllers/attendController.js"
import verifyToken  from "../middleware/authMiddleware.js";
import isAdmin from "../middleware/AdminMiddleware.js"

const router = express.Router();
router.post("/mark", verifyToken, markAttendance);
router.get("/my", verifyToken, getMyAttendance);
router.get("/all", verifyToken, isAdmin, getAllAttendance);

export default router;