import { Router } from "express";
import { RecursoController } from "../controllers/RecursoController";

const router = Router();

router.get("/", RecursoController.getAll);
router.get("/:id", RecursoController.getById);
router.post("/", RecursoController.create);
router.put("/:id", RecursoController.update);
router.delete("/:id", RecursoController.remove);

export default router;
