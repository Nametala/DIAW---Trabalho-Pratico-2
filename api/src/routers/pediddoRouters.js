import { Router } from "express"
import { criar, mostrar, buscar, atualizar, cancelar, avaliar, executar } from "../controllers/pedidoController.js"
import { autenticar, permitir } from "../middlewares/auth.js"
import { validarPedido } from "../middlewares/pedido.js"

const router = Router()

router.use(autenticar)

router.post("/", permitir("cliente"), validarPedido, criar)
router.get("/", mostrar)
router.get("/:id", buscar)
router.patch("/:id", permitir("cliente"), validarPedido, atualizar)
router.patch("/:id/cancelar", permitir("cliente"), cancelar)
router.patch("/:id/avaliar", permitir("agente"), avaliar) // atualiza status
router.patch("/:id/executar", permitir("agente"), executar)

export default router
