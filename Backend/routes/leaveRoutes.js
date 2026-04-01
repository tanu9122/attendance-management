import express from "express"
import { applyLeave,getAllLeaves,getMyLeaves,updateLeave } from "../Controllers/leaveController.js";
import verifyToken from "../middleware/authMiddleware.js";
import isAdmin from "../middleware/AdminMiddleware.js";
const router = express.Router();

router.post("/apply", verifyToken, applyLeave);
router.get("/my", verifyToken, getMyLeaves);
router.get("/all", verifyToken, isAdmin, getAllLeaves);
router.put("/:id", verifyToken, isAdmin, updateLeave);

export default router;