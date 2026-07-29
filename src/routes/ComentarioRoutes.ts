import { Router } from "express";
import { ComentarioController } from "../controllers/ComentarioController";

const router = Router();

router.get("/", ComentarioController.getAll);
router.get("/:id", ComentarioController.getById);
router.post("/", ComentarioController.create);
router.put("/:id", ComentarioController.update);
router.delete("/:id", ComentarioController.remove);

export default router;
