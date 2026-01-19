import express from "express";
import {
  getuser,
  createuser,
  updateuser,
  deleteuser
} from "../controllers/user.controller.js";

const router = express.Router();

router.get("/", getuser);
router.post("/", createuser);
router.put("/:id", updateuser);
router.delete("/:id", deleteuser);

export default router;
