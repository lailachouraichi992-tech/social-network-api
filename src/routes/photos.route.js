import express from "express";
import {
  getphotos,
  createphotos,
  updatephotos,
  deletephotos
} from "../controllers/photos.controller.js";

const router = express.Router();

router.get("/", getphotos);
router.post("/", createphotos);
router.put("/:id", updatephotos);
router.delete("/:id", deletephotos);

export default router;
