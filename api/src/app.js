import express from "express"
import cors from "cors"
import auth from "./routers/authRouters.js"
import agentes from "./routers/agentesRouters.js"
import automoveis from "./routers/automovelRouters.js"
import clientes from "./routers/clienteRouters.js"
import contratos from "./routers/contratoCredito.js"
import pedidos from "./routers/pediddoRouters.js"

const app = express()

app.use(cors()) // libera as portas pra trabalhar back e front
app.use(express.json()) // transforma o corpo das reqs em json
app.use(express.static(import.meta.dirname + "/../../web")) // serve o front em http://localhost:3000

app.use("/login", auth)
app.use("/agentes", agentes)
app.use("/automoveis", automoveis)
app.use("/clientes", clientes)
app.use("/contratos", contratos)
app.use("/pedidos", pedidos)

export default app
