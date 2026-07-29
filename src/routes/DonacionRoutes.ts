import { Router } from "express";
import { DonacionController } from "../controllers/DonacionController";

const router = Router();

router.get("/", DonacionController.getAll);
router.get("/:id", DonacionController.getById);
router.post("/", DonacionController.create);
router.put("/:id", DonacionController.update);
router.delete("/:id", DonacionController.remove);

export default router;
