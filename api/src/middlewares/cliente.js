export const validarCliente = (req, res, next) => {
    const {nome, cpf} = req.body

    if(!nome || !cpf){
        return res.status(400).json({erro: "nome e cpf sao obrigatorios"})
    }
    if(String(cpf).length !== 11){
        return res.status(400).json({erro: "cpf deve ter 11 digitos"})
    }
    next()
}
