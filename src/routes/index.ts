import { Router } from "express";
import DepartamentoRoutes from "./DepartamentoRoutes";
import MunicipioRoutes from "./MunicipioRoutes";
import UsuarioRoutes from "./UsuarioRoutes";
import CategoriaReporteRoutes from "./CategoriaReporteRoutes";
import ReporteRoutes from "./ReporteRoutes";
import ComentarioRoutes from "./ComentarioRoutes";
import EventoRoutes from "./EventoRoutes";
import VoluntarioRoutes from "./VoluntarioRoutes";
import DonacionRoutes from "./DonacionRoutes";
import RecursoRoutes from "./RecursoRoutes";

const router = Router();

router.use("/departamentos", DepartamentoRoutes);
router.use("/municipios", MunicipioRoutes);
router.use("/usuarios", UsuarioRoutes);
router.use("/categorias-reporte", CategoriaReporteRoutes);
router.use("/reportes", ReporteRoutes);
router.use("/comentarios", ComentarioRoutes);
router.use("/eventos", EventoRoutes);
router.use("/voluntarios", VoluntarioRoutes);
router.use("/donaciones", DonacionRoutes);
router.use("/recursos", RecursoRoutes);

export default router;
