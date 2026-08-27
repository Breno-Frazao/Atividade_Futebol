const express = require("express")
const clubes = require("../dados.json")

const calcularDados = () => {
    clubes.forEach(c => {
        c.vitorias = Number(c.vitorias)
        c.empates = Number(c.empates)
        c.derrotas = Number(c.derrotas)

        c.jogos = c.vitorias + c.empates + c.derrotas
        c.pontos = (c.vitorias * 3) + c.empates
    })
}

const mostrarClubes = (req, res) => {
    calcularDados()
    res.send(clubes)
}

const novoClube = (req, res) => {
    if (req.body) {
        clubes.push(req.body)
        res.send("Clube cadastrado com sucesso!")
    } else {
        res.send("Erro ao cadastrar clube")
    }
}

const app = express()

app.use(express.urlencoded({ extended: true }))

const porta = 3001

app.post("/", novoClube)
app.get("/", mostrarClubes)

app.listen(porta, () => {
    console.log(`Futebol: http://127.0.0.1:${porta}`)
})