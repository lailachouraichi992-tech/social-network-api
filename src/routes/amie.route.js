
import express from "express";
import {
  getamie,
  createamie,
  updateamie,
  deleteamie
} from "../controllers/amie.controller.js";

const router = express.Router();

router.get("/", getamie);
router.post("/", createamie);
router.put("/:id", updateamie);
router.delete("/:id", deleteamie);

export default router;
