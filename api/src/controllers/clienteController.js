import Cliente from "../models/Cliente.js"
import Usuario from "../models/Usuario.js"
import Pedido from "../models/Pedido.js"
import Automovel from "../models/Automovel.js"
import { criarUsuario } from "./authController.js"

//post
export const criar = async(req, res) => {
    const cliente = await Cliente.create(req.body)
    await criarUsuario(req.body.email, req.body.senha, "cliente", cliente._id)
    res.status(201).json(cliente)
}

//get - mostrar
export const mostrar = async(req, res) => {
    const clientes = await Cliente.find()
    res.json(clientes)
}

//get - buscar
export const buscar = async(req, res) => {
    // agente ve qualquer cliente, cliente so ve ele mesmo
    if(req.usuario.perfil === "cliente" && req.usuario.id !== req.params.id){
        return res.status(403).json({erro: "sem permissao"})
    }
    const cliente = await Cliente.findById(req.params.id)
    if(!cliente){
        return res.status(404).json({erro: "cliente nao encontrado"})
    }
    res.json(cliente)
}


//delete
export const deletar = async(req, res) => {
    const id = req.params.id
    if(await Pedido.exists({cliente: id}) || await Automovel.exists({donoCliente: id})){
        return res.status(400).json({erro: "cliente tem pedidos ou automoveis"})
    }
    const cliente = await Cliente.findByIdAndDelete(id)
    if(!cliente){
        return res.status(404).json({erro: "cliente nao encontrado"})
    }
    await Usuario.deleteOne({cliente: id})
    res.json(cliente)
}

//update
export const atualizar = async(req, res) => {
    const cliente = await Cliente.findById(req.params.id)
    if(!cliente){
        return res.status(404).json({erro: "cliente nao encontrado"})
    }
    cliente.set(req.body)
    await cliente.save() // save roda as validacoes (ex: maximo 3 empregos)
    res.json(cliente)
}
