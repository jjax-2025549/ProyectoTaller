import { Router } from "express";
import { ReporteController } from "../controllers/ReporteController";

const router = Router();

router.get("/", ReporteController.getAll);
router.get("/:id", ReporteController.getById);
router.post("/", ReporteController.create);
router.put("/:id", ReporteController.update);
router.delete("/:id", ReporteController.remove);

export default router;
