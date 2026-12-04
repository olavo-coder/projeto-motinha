import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';

// config
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const datapath = path.join(__dirname, "..", "BD", "tabela_manutencao.json")

// logic

export async function Listall() {
    const content = await fs.readFile(datapath, 'utf-8');
    return JSON.parse(content);
}

export async function Saveall(param) {
    await fs.writeFile(datapath, JSON.stringify(param, null, 2), 'utf-8')

}

// leads
export async function manageleads(data) {
    const leads = await Listall()
    const lead = {
        nome: data.nome,
        email: data.email
    };

    leads.push(lead)
    await Saveall(leads);
    return lead;
}

export async function manipuladorManutencao(dados) {
    const conteudo = await fs.readFile(caminhoDadosManutencao, 'utf-8');
    const manutencoes = JSON.parse(conteudo);
    const manutencao = {
        id: randomUUID(),
        nome: dados.nome,
        email: dados.email,
        telefone: dados.telefone,
        modelo: dados.modelo,
        tipo_manutencao: dados.tipo_manutencao,
        data_entrada: dados.data_entrada,
        descricao: dados.descricao
    };


manutencoes.push(manutencao);
await fs.writeFile(caminhoDadosManutencao, JSON.stringify(manutencoes, null, 2), 'utf-8');
return manutencao;

}

// functions