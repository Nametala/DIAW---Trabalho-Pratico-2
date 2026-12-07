const API = "http://localhost:3000"
const el = (id) => document.getElementById(id)

let sessao = JSON.parse(sessionStorage.getItem("sessao")) // {token, perfil, id}

async function chamar(metodo, rota, corpo) {
    const res = await fetch(API + rota, {
        method: metodo,
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${sessao?.token}`,
        },
        body: corpo && JSON.stringify(corpo),
    })
    const dados = res.status === 500 ? { erro: "dados invalidos ou repetidos" } : await res.json()
    el("saida").textContent = res.ok ? "" : dados.erro
    return res.ok ? dados : null
}

// quando o form for enviado, manda os campos pra funcao
function aoEnviar(id, funcao) {
    el(id).addEventListener("submit", async (e) => {
        e.preventDefault()
        const ok = await funcao(Object.fromEntries(new FormData(e.target)))
        if (ok) {
            e.target.reset()
            await carregar()
            el("saida").textContent = "Feito!"
        }
    })
}

function botao(texto, acao) {
    const b = document.createElement("button")
    b.textContent = texto
    b.onclick = async () => {
        if (await acao()) carregar()
    }
    return b
}

function item(texto, ...botoes) {
    const li = document.createElement("li")
    li.append(texto + " ", ...botoes) // append de texto nao interpreta html
    return li
}

const data = (d) => new Date(d).toLocaleDateString("pt-BR", { timeZone: "UTC" })

function acoes(p) {
    if (sessao.perfil === "cliente") {
        if (!["Em análise", "Aprovado"].includes(p.status)) return []
        return [botao("Cancelar", () => chamar("PATCH", `/pedidos/${p._id}/cancelar`))]
    }
    if (p.status === "Aprovado") {
        return [botao("Executar contrato", () => chamar("PATCH", `/pedidos/${p._id}/executar`))]
    }
    if (p.status !== "Em análise") return []

    const obs = document.createElement("input")
    obs.placeholder = "Justificativa"
    obs.ariaLabel = "Justificativa"
    const avaliar = (avaliacao) => chamar("PATCH", `/pedidos/${p._id}/avaliar`, { avaliacao, observacao: obs.value })
    return [obs, botao("Aprovar", () => avaliar("aprovado")), botao("Reprovar", () => avaliar("reprovado"))]
}

async function carregar() {
    el("logado").textContent = sessao ? `Logado como ${sessao.perfil}` : "Ninguém logado"
    el("sair").hidden = !sessao
    el("areaPedidos").hidden = !sessao
    el("areaCliente").hidden = sessao?.perfil !== "cliente"
    el("areaAgente").hidden = sessao?.perfil !== "agente"
    if (!sessao) return

    const carros = await chamar("GET", "/automoveis")
    const pedidos = await chamar("GET", "/pedidos")
    if (!carros || !pedidos) return

    const nomeCarro = Object.fromEntries(carros.map((c) => [c._id, `${c.marca} ${c.modelo} ${c.placa}`]))
    const opcoes = carros.map((c) => new Option(nomeCarro[c._id], c._id))
    el("novoPedido").automovel.replaceChildren(...(opcoes.length ? opcoes : [new Option("Nenhum automóvel cadastrado", "")]))

    const nomeCliente = {}
    if (sessao.perfil === "agente") {
        const clientes = await chamar("GET", "/clientes")
        el("clientes").replaceChildren(...clientes.map((c) => {
            nomeCliente[c._id] = c.nome
            const renda = c.empregos.map((e) => `${e.empregador}: R$ ${e.rendimento}`).join(", ")
            return item(`${c.nome} | CPF ${c.cpf} | ${c.profissao} | ${renda || "sem rendimentos"}`)
        }))
    } else {
        el("meusDados").textContent = JSON.stringify(await chamar("GET", `/clientes/${sessao.id}`), null, 2)
    }

    el("pedidos").replaceChildren(...pedidos.map((p) => {
        const quem = nomeCliente[p.cliente] ? nomeCliente[p.cliente] + " | " : ""
        const parecer = p.avaliacao?.observacao ? ` (${p.avaliacao.observacao})` : ""
        return item(`${quem}${nomeCarro[p.automovel]} | ${data(p.dataInicio)} a ${data(p.dataFim)} | ${p.status}${parecer}`, ...acoes(p))
    }))
}

aoEnviar("login", async (campos) => {
    const dados = await chamar("POST", "/login", campos)
    if (dados) {
        sessao = dados
        sessionStorage.setItem("sessao", JSON.stringify(dados))
    }
    return dados
})

aoEnviar("cadastroCliente", (c) => {
    const { rua, numero, bairro, cidade, estado, cep } = c
    const empregos = [1, 2, 3]
        .filter((i) => c["empregador" + i])
        .map((i) => ({ empregador: c["empregador" + i], rendimento: Number(c["rendimento" + i]) }))
    return chamar("POST", "/clientes", { ...c, endereco: { rua, numero, bairro, cidade, estado, cep }, empregos })
})

aoEnviar("cadastroAgente", (campos) => chamar("POST", "/agentes", campos))
aoEnviar("novoPedido", (campos) => chamar("POST", "/pedidos", campos))
aoEnviar("novoAutomovel", (campos) => chamar("POST", "/automoveis", { ...campos, donoAgente: sessao.id }))

el("sair").onclick = () => {
    sessionStorage.clear()
    location.reload()
}

carregar()
