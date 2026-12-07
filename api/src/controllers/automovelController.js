import Automovel from "../models/Automovel.js"
import Pedido from "../models/Pedido.js"

//post
export const criar = async(req, res) => {
    const automovel = await Automovel.create(req.body)
    res.status(201).json(automovel)
}

//get - mostrar
export const mostrar = async(req, res) => {
    const automovel = await Automovel.find()
    res.json(automovel)
}

//get - buscar
export const buscar = async(req, res) => {
    const automovel = await Automovel.findById(req.params.id)
    if(!automovel){
        return res.status(404).json({erro: "automovel nao encontrado"})
    }
    res.json(automovel)
}


//delete
export const deletar = async(req, res) => {
    if(await Pedido.exists({automovel: req.params.id})){
        return res.status(400).json({erro: "automovel tem pedidos"})
    }
    const automovel = await Automovel.findByIdAndDelete(req.params.id)
    if(!automovel){
        return res.status(404).json({erro: "automovel nao encontrado"})
    }
    res.json(automovel)
}

//update
export const atualizar = async(req, res) => {
    const automovel = await Automovel.findById(req.params.id)
    if(!automovel){
        return res.status(404).json({erro: "automovel nao encontrado"})
    }
    automovel.set(req.body)
    await automovel.save() // save roda a regra do dono unico
    res.json(automovel)
}
