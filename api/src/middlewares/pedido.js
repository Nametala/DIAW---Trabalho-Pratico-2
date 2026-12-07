export const validarPedido = (req, res, next) => {
    const {automovel, dataInicio, dataFim} = req.body

    if(!automovel || !dataInicio || !dataFim){
        return res.status(400).json({erro: "automovel e periodo devem ser preenchidos"})
    }

    const hoje = new Date().toLocaleDateString("en-CA") // AAAA-MM-DD
    if(new Date(dataInicio) < new Date(hoje) || new Date(dataFim) <= new Date(dataInicio)){
        return res.status(400).json({erro: "datas invalidas"})
    }
    next()
}
