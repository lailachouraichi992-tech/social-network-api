
import express from "express";
import {
  getpublication,
  createpublication,
  updatepublication,
  deletepublication
} from "../controllers/publication.controller.js";

const router = express.Router();

router.get("/", getpublication);
router.post("/", createpublication);
router.put("/:id", updatepublication);
router.delete("/:id", deletepublication);

export default router;
