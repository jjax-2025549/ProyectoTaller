import { Router } from "express";
import { VoluntarioController } from "../controllers/VoluntarioController";

const router = Router();

router.get("/", VoluntarioController.getAll);
router.get("/:id", VoluntarioController.getById);
router.post("/", VoluntarioController.create);
router.put("/:id", VoluntarioController.update);
router.delete("/:id", VoluntarioController.remove);

export default router;
