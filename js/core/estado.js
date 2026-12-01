import { lerDados, salvarDados } from './armazenamento.js';

function gerarId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function criarSlug(texto) {
    return texto.replace(/[^a-z0-9]/g, '');
}

function dataHoje() {
    const agora = new Date();
    const ano = agora.getFullYear();
    const mes = String(agora.getMonth() + 1).padStart(2, '0');
    const dia = String(agora.getDate()).padStart(2, '0');
    return `${ano}-${mes}-${dia}`;
}

function normalizarAgente (nome) {
    return nome
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/\s+/g, ' ')
        .trim();
}

export function iniciarPesquisaDoDia({ agenteLista, distrito, nucleo }) {
    const dados = lerDados();
    const agenteChave = normalizarAgente(agenteLista);
    const data = dataHoje();

    const [aaaa, mm, dd] = data.split('-');
    const id = `${dd}${mm}${aaaa}-${criarSlug(agenteChave)}`;

    let dia = dados.dias.find( (d) => d.id === id );

    if (!dia) {
        dia = {
            id,
            data,
            agenteLista,
            agenteChave,
            distrito,
            nucleo,
            status: 'aberto',
            dataCriacao: new Date().toISOString()
        };
        dados.dias.push(dia);
    }

    dados.agenteTerritorial = { agenteLista, distrito, nucleo };

    if (!salvarDados(dados)) return null;
    return dia;
}

export function buscarDia(id) {
    const dados = lerDados();
    return dados.dias.find((d) => d.id === id) || null;
}

export function iniciarRua({ diaId, agenteRua, logradouro, cep, coordInicio, coordFim}) {
    const dados = lerDados();

    if (!dados.dias.some((d) => d.id === diaId)) return null;

    const rua = {
        id: gerarId(),
        diaId,
        agenteRua,
        logradouro,
        cep,
        coordInicio,
        coordFim,
        status: 'aberta',
        dataCriacao: new Date().toISOString()
    };

    dados.ruas.push(rua);

    if (!salvarDados(dados)) return null;
    return rua;
}

export function ruasDoDia(diaId) {
    return lerDados().ruas.filter((r) => r.diaId === diaId);
}

export function buscarRua(id) {
    return lerDados().ruas.find((r) => r.id === id) || null;
}

export function registrarVisita({ruaId, lado, lote, quadra, numero, obs, status, tentativa}) {
    const dados = lerDados();

    if (!dados.ruas.some((r) => r.id === ruaId)) return null;

    const visita = {
        id: gerarId(),
        ruaId,
        lado,
        lote,
        quadra,
        numero,
        obs,
        status,
        tentativa,
        dataCriacao: new Date().toISOString()
    };

    dados.visitas.push(visita);

    if (!salvarDados(dados)) return null;
    return visita;
}

export function visitasDaRua(ruaId) {
    return lerDados().visitas.filter((v) => v.ruaId === ruaId);
}