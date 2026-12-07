import ContratoCredito from "../models/ContratoCredito.js"
import Pedido from "../models/Pedido.js"
import Agente from "../models/Agente.js"

// banco ve os contratos dele, cliente ve os contratos dos pedidos dele
const filtro = async(req) => {
    if(req.usuario.perfil === "agente"){
        return {banco: req.usuario.id}
    }
    return {pedido: await Pedido.find({cliente: req.usuario.id}).distinct("_id")}
}

//post
export const criar = async(req, res) => {
    const {pedido, valorFinanciado, prazoMeses} = req.body

    if(!(await Agente.exists({_id: req.usuario.id, tipo: "banco"}))){
        return res.status(403).json({erro: "apenas bancos concedem credito"})
    }
    if(!(await Pedido.exists({_id: pedido, status: ["Aprovado", "Contrato em execução"]}))){
        return res.status(400).json({erro: "o pedido precisa estar aprovado"})
    }

    const contrato = await ContratoCredito.create({pedido, valorFinanciado, prazoMeses, banco: req.usuario.id})
    res.status(201).json(contrato)
}

//get - mostrar
export const mostrar = async(req, res) => {
    const contrato = await ContratoCredito.find(await filtro(req))
    res.json(contrato)
}

//get - buscar
export const buscar = async(req, res) => {
    const contrato = await ContratoCredito.findOne({$and: [{_id: req.params.id}, await filtro(req)]})
    if(!contrato){
        return res.status(404).json({erro: "contrato nao encontrado"})
    }
    res.json(contrato)
}


//update
export const atualizar = async(req, res) => {
    const {valorFinanciado, prazoMeses, situacao} = req.body
    const contrato = await ContratoCredito.findOneAndUpdate(
        {_id: req.params.id, banco: req.usuario.id},
        {valorFinanciado, prazoMeses, situacao}, // mongoose ignora o que vier undefined
        {returnDocument: "after", runValidators: true}
    )
    if(!contrato){
        return res.status(404).json({erro: "contrato nao encontrado"})
    }
    res.json(contrato)
}
