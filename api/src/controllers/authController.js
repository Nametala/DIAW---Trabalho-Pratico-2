import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import Usuario from "../models/Usuario.js"

export const criarUsuario = async(email, senha, perfil, id) => {
    const hash = await bcrypt.hash(String(senha), 10)
    await Usuario.create({email, senha: hash, perfil, [perfil]: id})
}

//post
export const login = async(req, res) => {
    const {email, senha} = req.body

    const usuario = await Usuario.findOne({email: String(email)}).select("+senha")
    if(!usuario || !(await bcrypt.compare(String(senha), usuario.senha))){
        return res.status(401).json({erro: "email ou senha invalidos"})
    }

    const token = jwt.sign(
        {id: usuario[usuario.perfil], perfil: usuario.perfil},
        process.env.JWT_SECRET,
        {expiresIn: "8h"}
    )
    res.json({token, perfil: usuario.perfil, id: usuario[usuario.perfil]})
}
