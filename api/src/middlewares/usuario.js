import Usuario from "../models/Usuario.js"

// roda antes de criar cliente/agente, pra nao sobrar cadastro sem login
export const validarUsuario = async(req, res, next) => {
    const {email, senha} = req.body

    if(!email || !senha || String(senha).length < 8){
        return res.status(400).json({erro: "email e senha (minimo 8 caracteres) sao obrigatorios"})
    }
    if(await Usuario.exists({email: String(email)})){
        return res.status(400).json({erro: "email ja cadastrado"})
    }
    next()
}
