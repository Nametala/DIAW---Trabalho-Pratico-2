import { Router } from "express"
import { criar, mostrar, buscar, deletar, atualizar } from "../controllers/agenteControllers.js"
import { autenticar, proprio } from "../middlewares/auth.js"
import { validarUsuario } from "../middlewares/usuario.js"

const router = Router()

// ponytail: cadastro de agente aberto; em producao precisaria de aprovacao de um admin
router.post("/", validarUsuario, criar)
router.get("/", autenticar, mostrar)
router.get("/:id", autenticar, buscar)
router.delete("/:id", autenticar, proprio, deletar)
router.patch("/:id", autenticar, proprio, atualizar)

export default router
