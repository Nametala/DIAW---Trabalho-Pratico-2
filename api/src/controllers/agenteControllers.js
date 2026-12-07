import Agente from "../models/Agente.js"
import Usuario from "../models/Usuario.js"
import Pedido from "../models/Pedido.js"
import Automovel from "../models/Automovel.js"
import ContratoCredito from "../models/ContratoCredito.js"
import { criarUsuario } from "./authController.js"

//post
export const criar = async(req, res) => {
    const agente = await Agente.create(req.body)
    await criarUsuario(req.body.email, req.body.senha, "agente", agente._id)
    res.status(201).json(agente)
}

//get - mostrar
export const mostrar = async(req, res) => {
    const agente = await Agente.find()
    res.json(agente)
}

//get - buscar
export const buscar = async(req, res) => {
    const agente = await Agente.findById(req.params.id)
    if(!agente){
        return res.status(404).json({erro: "agente nao encontrado"})
    }
    res.json(agente)
}


//delete
export const deletar = async(req, res) => {
    const id = req.params.id
    const emUso = await Pedido.exists({"avaliacao.agente": id})
        || await ContratoCredito.exists({banco: id})
        || await Automovel.exists({donoAgente: id})
    if(emUso){
        return res.status(400).json({erro: "agente tem avaliacoes, contratos ou automoveis"})
    }
    const agente = await Agente.findByIdAndDelete(id)
    if(!agente){
        return res.status(404).json({erro: "agente nao encontrado"})
    }
    await Usuario.deleteOne({agente: id})
    res.json(agente)
}

//update
export const atualizar = async(req, res) => {
    const agente = await Agente.findById(req.params.id)
    if(!agente){
        return res.status(404).json({erro: "agente nao encontrado"})
    }
    agente.set(req.body)
    // senao uma empresa virava banco e liberava credito
    if(agente.isModified("tipo")){
        return res.status(400).json({erro: "o tipo do agente nao pode mudar"})
    }
    await agente.save()
    res.json(agente)
}
