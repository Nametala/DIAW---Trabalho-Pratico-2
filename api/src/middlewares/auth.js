import jwt from "jsonwebtoken"

// confere o token e guarda quem esta logado em req.usuario
export const autenticar = (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1] // "Bearer token"

    jwt.verify(token, process.env.JWT_SECRET, (err, usuario) => {
        if(err){
            return res.status(401).json({erro: "faca login"})
        }
        req.usuario = usuario // {id, perfil}  id = id do cliente ou do agente
        next()
    })
}

export const permitir = (perfil) => (req, res, next) => {
    if(req.usuario.perfil !== perfil){
        return res.status(403).json({erro: "sem permissao"})
    }
    next()
}

// so o proprio dono do cadastro
export const proprio = (req, res, next) => {
    if(req.usuario.id !== req.params.id){
        return res.status(403).json({erro: "sem permissao"})
    }
    next()
}
