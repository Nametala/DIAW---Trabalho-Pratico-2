import { Router } from "express"
import { criar, mostrar, buscar, deletar, atualizar } from "../controllers/clienteController.js"
import { autenticar, permitir, proprio } from "../middlewares/auth.js"
import { validarCliente } from "../middlewares/cliente.js"
import { validarUsuario } from "../middlewares/usuario.js"

const router = Router()

router.post("/", validarCliente, validarUsuario, criar) // cadastro, sem login
router.get("/", autenticar, permitir("agente"), mostrar)
router.get("/:id", autenticar, buscar)
router.delete("/:id", autenticar, proprio, deletar)
router.patch("/:id", autenticar, proprio, atualizar)

export default router
