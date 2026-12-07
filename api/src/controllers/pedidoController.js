import Pedido from "../models/Pedido.js"
import Automovel from "../models/Automovel.js"
import ContratoCredito from "../models/ContratoCredito.js"

// cliente so enxerga os pedidos dele, agente enxerga todos
const filtro = (req) => req.usuario.perfil === "cliente" ? {cliente: req.usuario.id} : {}

//post
export const criar = async(req, res) => {
    const {automovel, dataInicio, dataFim} = req.body
    if(!(await Automovel.exists({_id: automovel}))){
        return res.status(404).json({erro: "automovel nao encontrado"})
    }
    // cliente vem do token e status vem do default, o body nao manda neles
    const pedido = await Pedido.create({cliente: req.usuario.id, automovel, dataInicio, dataFim})
    res.status(201).json(pedido)
}

//get - mostrar  (?status=Em análise pra ver os pendentes)
export const mostrar = async(req, res) => {
    const busca = filtro(req)
    if(req.query.status){
        busca.status = String(req.query.status)
    }
    const pedido = await Pedido.find(busca)
    res.json(pedido)
}

//get - buscar
export const buscar = async(req, res) => {
    const pedido = await Pedido.findOne({_id: req.params.id, ...filtro(req)})
    if(!pedido){
        return res.status(404).json({erro: "pedido nao encontrado"})
    }
    res.json(pedido)
}

//update
export const atualizar = async(req, res) => {
    const {automovel, dataInicio, dataFim} = req.body
    if(!(await Automovel.exists({_id: automovel}))){
        return res.status(404).json({erro: "automovel nao encontrado"})
    }
    const pedido = await Pedido.findOneAndUpdate(
        {_id: req.params.id, cliente: req.usuario.id, status: "Em análise"},
        {automovel, dataInicio, dataFim},
        {returnDocument: "after", runValidators: true}
    )
    if(!pedido){
        return res.status(404).json({erro: "pedido nao encontrado ou ja avaliado"})
    }
    res.json(pedido)
}

//cancelar
export const cancelar = async(req, res) => {
    const pedido = await Pedido.findOneAndUpdate(
        {_id: req.params.id, cliente: req.usuario.id, status: ["Em análise", "Aprovado"]},
        {status: "Cancelado"},
        {returnDocument: "after"}
    )
    if(!pedido){
        return res.status(404).json({erro: "pedido nao encontrado ou nao pode ser cancelado"})
    }
    await ContratoCredito.updateOne({pedido: pedido._id}, {situacao: "cancelado"})
    res.json(pedido)
}

//avaliar
export const avaliar = async(req, res) => {
    const {avaliacao, observacao} = req.body
    if(!["aprovado", "reprovado"].includes(avaliacao) || !observacao){
        return res.status(400).json({erro: "avaliacao (aprovado/reprovado) e observacao sao obrigatorias"})
    }
    const pedido = await Pedido.findOneAndUpdate(
        {_id: req.params.id, status: "Em análise"},
        {
            status: avaliacao === "aprovado" ? "Aprovado" : "Reprovado",
            avaliacao: {agente: req.usuario.id, data: new Date(), avaliacao, observacao},
        },
        {returnDocument: "after", runValidators: true}
    )
    if(!pedido){
        return res.status(404).json({erro: "pedido nao encontrado ou nao esta em analise"})
    }
    res.json(pedido)
}

//executar contrato (so pedido aprovado)
export const executar = async(req, res) => {
    const pedido = await Pedido.findOneAndUpdate(
        {_id: req.params.id, status: "Aprovado"},
        {status: "Contrato em execução"},
        {returnDocument: "after"}
    )
    if(!pedido){
        return res.status(404).json({erro: "pedido nao encontrado ou nao esta aprovado"})
    }
    res.json(pedido)
}
