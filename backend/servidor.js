//imports
import express from "express";
import { json } from "node:stream/consumers";
import { fileURLToPath } from "node:url";
import { Saveall,Listall,manageleads, manipuladorManutencao } from "./manipulador/manipulador.js"


//Configurações do servidor
export const app = express();
app.use(express.json());

//Coisa nova - fazer os back ver o front
//Caminho absoluto da pasta front
const pastaFront = fileURLToPath(new URL("../frontend/", import.meta.url));

//Serve arquivos estáticos da pasta frontend, com html, css e js.
app.use(express.static(pastaFront));

//urlencoded é necessário para processar dados de formulários enviados via PC
app.use(express.urlencoded({ extend: true }));


//Rotas
//1 - Bem Vindo - LP
app.get("/", (req, res) => {
    res.redirect("/pages/landing-page.html");
});

//2 - Post do leads
app.post("/inscrever", async (req, res) => {
    try {
        const lead = await manageleads(req.body);
        res.status(201).json({mensagem: "Cadastro realizado com sucesso ;)"});
    }
    catch (error) {
        //Para o cliente
        res.status(400), json({ erro: error.message });

        //
        console.log("erro", error);
    }

});

//2 - Post do formulario de manutenção
app.post("/manutencao", async (req, res)=>{
    try{
        const manutencao = await manipuladorManutencao(req.body);
        res.status(201).json({mensagem: "Entrada de manutenção realizada com sucesso"})

    }catch(error){

        res.status(400).json({erro: error.massage});

        console.log("erro", error);
    }
});


//Funções auxiliares
app.listen(3000, () => {
    console.log("Servidor rodando na rota 3000");
});