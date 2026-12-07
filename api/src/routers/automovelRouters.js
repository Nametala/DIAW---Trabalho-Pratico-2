import { Router } from "express"
import { criar, mostrar, buscar, deletar, atualizar } from "../controllers/automovelController.js"
import { autenticar, permitir } from "../middlewares/auth.js"

const router = Router()

router.use(autenticar)

router.post("/", permitir("agente"), criar)
router.get("/", mostrar)
router.get("/:id", buscar)
router.delete("/:id", permitir("agente"), deletar)
router.patch("/:id", permitir("agente"), atualizar)

export default router
