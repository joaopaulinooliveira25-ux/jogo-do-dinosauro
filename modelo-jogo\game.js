// Elementos da tela
const canvas = document.getElementById("telaJogo");
const contexto = canvas.getContext("2d");

const textoRodada = document.getElementById("textoRodada");
const textoPontos = document.getElementById("textoPontos");
const textoVidas = document.getElementById("textoVidas");
const botaoTema = document.getElementById("botaoTema");

const telaInicio = document.getElementById("telaInicio");
const telaFim = document.getElementById("telaFim");
const tituloFim = document.getElementById("tituloFim");
const resumoFim = document.getElementById("resumoFim");

const botaoIniciar = document.getElementById("botaoIniciar");
const botaoReiniciar = document.getElementById("botaoReiniciar");
const botaoPular = document.getElementById("botaoPular");

const grupoPortais = document.getElementById("grupoPortais");
const nomePaisPortal = document.getElementById("nomePaisPortal");
const botaoOpcao1 = document.getElementById("botaoOpcao1");
const botaoOpcao2 = document.getElementById("botaoOpcao2");

const avisoFeedback = document.getElementById("avisoFeedback");
const tituloFeedback = document.getElementById("tituloFeedback");
const mensagemFeedback = document.getElementById("mensagemFeedback");

// Verifica se o aparelho prefere menos animação
const reduzirAnimacao = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Banco de países com biomas/climas para o 8º ano (sorteia 10 por partida)
const bancoPaises = [
  {
    pais: "Brasil",
    correto: "Floresta Tropical / Equatorial",
    errado: "Tundra Ártica",
    explicacao: "O Brasil abriga a Amazônia, a maior floresta tropical do mundo, com clima quente e muito úmido."
  },
  {
    pais: "Egito",
    correto: "Deserto / Clima Árido",
    errado: "Floresta Temperada",
    explicacao: "Grande parte do Egito fica no Deserto do Saara, onde quase não chove e faz muito calor de dia."
  },
  {
    pais: "Rússia",
    correto: "Taiga e Tundra / Clima Polar e Frio",
    errado: "Savana Tropical",
    explicacao: "Por estar bem ao norte, a Rússia tem invernos rigorosos, florestas de pinheiros (Taiga) e solo congelado (Tundra)."
  },
  {
    pais: "Austrália",
    correto: "Deserto e Savana / Clima Semiárido",
    errado: "Floresta Boreal",
    explicacao: "O interior da Austrália (chamado de Outback) é muito seco e quente, cercado por savanas."
  },
  {
    pais: "Canadá",
    correto: "Floresta Boreal (Taiga) / Clima Frio",
    errado: "Deserto Tropical",
    explicacao: "O Canadá tem grandes florestas de coníferas adaptadas à neve e temperaturas muito baixas no inverno."
  },
  {
    pais: "Quênia",
    correto: "Savana / Clima Tropical",
    errado: "Tundra Gelada",
    explicacao: "O Quênia, na África, é famoso por suas savanas com gramíneas, árvores espaçadas e estações seca e chuvosa."
  },
  {
    pais: "Indonésia",
    correto: "Floresta Tropical / Clima Equatorial",
    errado: "Estepe Fria",
    explicacao: "Localizada na linha do Equador, a Indonésia tem muitas chuvas, calor o ano todo e florestas densas."
  },
  {
    pais: "Noruega",
    correto: "Tundra e Floresta Fria / Clima Subpolar",
    errado: "Caatinga Semiárida",
    explicacao: "No norte da Europa, a Noruega tem clima frio, montanhas com neve e vegetação rasteira de tundra."
  },
  {
    pais: "Arábia Saudita",
    correto: "Deserto / Clima Árido",
    errado: "Mata Atlântica",
    explicacao: "A Arábia Saudita é coberta por vastos desertos de areia e possui um dos climas mais secos do planeta."
  },
  {
    pais: "Argentina",
    correto: "Pampas (Pradarias) / Clima Temperado",
    errado: "Floresta Equatorial",
    explicacao: "A Argentina possui grandes planícies de campos (os Pampas) com clima temperado e estações bem definidas."
  },
  {
    pais: "Groenlândia",
    correto: "Calota Polar e Tundra / Clima Polar",
    errado: "Savana Africana",
    explicacao: "A Groenlândia fica perto do Polo Norte e tem a maior parte do território coberta por gelo permanente."
  },
  {
    pais: "Japão",
    correto: "Floresta Temperada / Clima Temperado",
    errado: "Deserto Árido",
    explicacao: "O Japão possui quatro estações bem marcadas, chuvas regulares e florestas temperadas nas montanhas."
  },
  {
    pais: "Mongólia",
    correto: "Estepes e Deserto Frio / Clima Árido",
    errado: "Floresta Tropical Úmida",
    explicacao: "A Mongólia tem extensas estepes (campos secos) e o Deserto de Gobi, com verões quentes e invernos gelados."
  },
  {
    pais: "Colômbia",
    correto: "Floresta Tropical e Montanha",
    errado: "Tundra Polar",
    explicacao: "A Colômbia combina áreas de floresta amazônica quente com altas montanhas da Cordilheira dos Andes."
  }
];

// Variáveis de estado da partida
const totalRodadas = 10;
const pontuacaoMaxima = 1000;
let listaRodadas = [];
let rodadaAtual =