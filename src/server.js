const express = require("express")
const app = express()
const { prisma } = require ("./prisma.js")

app.use(express.json())

app.get("/", (req, res) => {
    res.json({ message: "API está funcionando! " })
})

app.post("/livros", async (req, res) => {
    const { titulo, autor, ano, genero} = req.body;

    if(!titulo || !autor || !ano || !genero) {
        res.status(400).json({error: "Todos os campos são obrigatórios"})
    }

    const livro = await prisma.livro.create({
        data: {
            titulo,
            autor,
            genero,
            ano:Number(ano)
        }
    })
    res.status(201).json(livro);
})

app.listen(3000, () => {
    console.log("API rodando em http://localhost:3000")
})