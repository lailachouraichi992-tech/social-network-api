
import express from "express";
import {
  getreels,
  createreels,
  updatereels,
  deletereels
} from "../controllers/reels.controller.js";

const router = express.Router();

router.get("/", getreels);
router.post("/", createreels);
router.put("/:id", updatereels);
router.delete("/:id", deletereels);

export default router;
