// API = Aplication Progamint Interface

// REST = Representational State Transfer 

// GET
// PUT/PATCH
// DELETE
// POST




import express, { response } from "express";

const app = express();
const PORT = 5309;

const arrResponse = [
    {nome: "Pedro", company:"Maida Health"},
    {nome: "Claudio", company:"Maida Health"},
];

app.get("/", (req,res) => {
    res.json(arrResponse);
});





app.listen(PORT,() => { 
    console.log(`Servidor rodando na porta ${PORT}`)});