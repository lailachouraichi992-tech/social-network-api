import express from "express";
import {
  getprofil,
  createprofil,
  updateprofil,
  deleteprofil
} from "../controllers/profil.controller.js";

const router = express.Router();

router.get("/", getprofil);
router.post("/", createprofil);
router.put("/:id", updateprofil);
router.delete("/:id", deleteprofil);

export default router;
