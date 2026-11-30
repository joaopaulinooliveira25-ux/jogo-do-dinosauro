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
let rodadaAtual = 0;
let pontos = 0;
let vidas = 3;
let jogoAtivo = false;
let tempoInicioPartida = 0;
let temporizadorFeedback = null;
let idAnimacao = null;

// Configurações do chão e do robô
const alturaChao = 290;
const robo = {
  x: 90,
  y: alturaChao - 54,
  largura: 44,
  altura: 54,
  velocidadeY: 0,
  gravidade: 0.65,
  forcaPulo: -13.5,
  noChao: true
};

// Obstáculos e portais holográficos na pista
let velocidadePista = 4.6;
let obstaculo = null;
let portal = null;
let distanciaPercorrida = 0;
let respostaPortalAtual = "";

// Embaralha e escolhe 10 países diferentes a cada partida
function sortearPaises() {
  const copia = [...bancoPaises];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia.slice(0, totalRodadas);
}

// Mostra uma mensagem curta explicando o acerto ou o erro
function mostrarExplicacao(titulo, texto, tipo) {
  tituloFeedback.textContent = titulo;
  mensagemFeedback.textContent = texto;
  avisoFeedback.className = "aviso-feedback " + tipo;

  if (temporizadorFeedback) {
    clearTimeout(temporizadorFeedback);
  }
  temporizadorFeedback = setTimeout(() => {
    avisoFeedback.classList.add("oculto");
  }, 4200);
}

// Atualiza placar, rodada e corações
function atualizarPlacar() {
  const rodadaExibida = Math.min(rodadaAtual + 1, totalRodadas);
  textoRodada.textContent = `País: ${rodadaExibida} / ${totalRodadas}`;
  textoPontos.textContent = `Pontos: ${pontos}`;
  textoVidas.textContent = vidas > 0 ? "❤️".repeat(vidas) : "💔";
}

// Faz o robô pular
function pular() {
  if (!jogoAtivo) return;
  if (robo.noChao) {
    robo.velocidadeY = robo.forcaPulo;
    robo.noChao = false;
  }
}

// Prepara o próximo obstáculo ou o portal do país da rodada
function gerarProximoEvento() {
  if (obstaculo || portal) return;

  if (distanciaPercorrida < 320) {
    obstaculo = {
      x: canvas.width + 40,
      y: alturaChao - 38,
      largura: 32,
      altura: 38
    };
  } else {
    const dadosPais = listaRodadas[rodadaAtual];
    portal = {
      x: canvas.width + 60,
      y: alturaChao - 130,
      largura: 54,
      altura: 130,
      pais: dadosPais.pais,
      resolvido: false
    };
    ativarBotoesPortal(dadosPais);
  }
}

// Exibe os botões com as duas opções de bioma/clima para o jogador escolher
function ativarBotoesPortal(dadosPais) {
  nomePaisPortal.textContent = dadosPais.pais;
  respostaPortalAtual = dadosPais.correto;

  const inverter = Math.random() < 0.5;
  botaoOpcao1.textContent = inverter ? dadosPais.errado : dadosPais.correto;
  botaoOpcao2.textContent = inverter ? dadosPais.correto : dadosPais.errado;

  grupoPortais.classList.remove("oculto");
}

function esconderBotoesPortal() {
  grupoPortais.classList.add("oculto");
}

// Verifica a resposta escolhida no portal
function escolherOpcaoPortal(textoEscolhido) {
  if (!jogoAtivo || !portal || portal.resolvido) return;

  const dadosPais = listaRodadas[rodadaAtual];
  portal.resolvido = true;
  esconderBotoesPortal();

  if (textoEscolhido === respostaPortalAtual) {
    pontos += 100;
    mostrarExplicacao(
      `✅ Acertou! (${dadosPais.pais})`,
      dadosPais.explicacao,
      "acerto"
    );
  } else {
    vidas -= 1;
    mostrarExplicacao(
      `❌ Portal errado! O certo era: ${dadosPais.correto}`,
      dadosPais.explicacao,
      "erro"
    );
  }

  portal = null;
  distanciaPercorrida = 0;
  avancarRodadaOuEncerrar();
}

// Passa para o próximo país e aumenta um pouco a velocidade
function avancarRodadaOuEncerrar() {
  atualizarPlacar();

  if (vidas <= 0) {
    encerrarJogo(false);
    return;
  }

  rodadaAtual += 1;
  if (rodadaAtual >= totalRodadas) {
    encerrarJogo(true);
    return;
  }

  velocidadePista = Math.min(7.8, 4.6 + rodadaAtual * 0.3);
  atualizarPlacar();
}

// Inicia ou reinicia uma partida
function iniciarJogo() {
  listaRodadas = sortearPaises();
  rodadaAtual = 0;
  pontos = 0;
  vidas = 3;
  velocidadePista = 4.6;
  distanciaPercorrida = 0;
  obstaculo = null;
  portal = null;

  robo.y = alturaChao - robo.altura;
  robo.velocidadeY = 0;
  robo.noChao = true;

  telaInicio.classList.add("oculto");
  telaFim.classList.add("oculto");
  avisoFeedback.classList.add("oculto");
  esconderBotoesPortal();

  atualizarPlacar();
  jogoAtivo = true;
  tempoInicioPartida = Date.now();

  if (idAnimacao) cancelAnimationFrame(idAnimacao);
  loopPrincipal();
  notificarAlturaPortal();
}

// Finaliza o jogo e envia o resultado para o portal
function encerrarJogo(venceu) {
  jogoAtivo = false;
  esconderBotoesPortal();

  const tempoEmMs = Date.now() - tempoInicioPartida;
  tituloFim.textContent = venceu ? "🏆 Missão Concluída!" : "⚡ Bateria Esgotada!";
  resumoFim.textContent = venceu
    ? `Você explorou todos os ${totalRodadas} países e fez ${pontos} de ${pontuacaoMaxima} pontos!`
    : `Você chegou até o país ${rodadaAtual + 1} de ${totalRodadas} e fez ${pontos} pontos. Tente novamente!`;

  telaFim.classList.remove("oculto");

  window.parent.postMessage(
    {
      type: "vrgame:finish",
      score: pontos,
      maxScore: pontuacaoMaxima,
      timeMs: tempoEmMs,
      detail: { jogo: "robogeo" }
    },
    "*"
  );

  notificarAlturaPortal();
}

// Atualiza posições e colisões a cada quadro
function atualizarLogica() {
  robo.y += robo.velocidadeY;
  if (robo.y + robo.altura >= alturaChao) {
    robo.y = alturaChao - robo.altura;
    robo.velocidadeY = 0;
    robo.noChao = true;
  } else {
    robo.velocidadeY += robo.gravidade;
  }

  distanciaPercorrida += velocidadePista;
  gerarProximoEvento();

  if (obstaculo) {
    obstaculo.x -= velocidadePista;

    const bateu =
      robo.x + 8 < obstaculo.x + obstaculo.largura &&
      robo.x + robo.largura - 8 > obstaculo.x &&
      robo.y + robo.altura - 4 > obstaculo.y;

    if (bateu) {
      vidas -= 1;
      obstaculo = null;
      mostrarExplicacao(
        "⚠️ Bateu na barreira de energia!",
        "Use o botão PULAR (ou Espaço) para saltar sobre os obstáculos do laboratório.",
        "erro"
      );
      atualizarPlacar();
      if (vidas <= 0) {
        encerrarJogo(false);
        return;
      }
    } else if (obstaculo && obstaculo.x + obstaculo.largura < 0) {
      obstaculo = null;
    }
  }

  if (portal) {
    portal.x -= velocidadePista * 0.75;

    if (portal.x <= robo.x + robo.largura && !portal.resolvido) {
      const dadosPais = listaRodadas[rodadaAtual];
      portal.resolvido = true;
      esconderBotoesPortal();
      vidas -= 1;
      mostrarExplicacao(
        `⏳ Tempo esgotado no portal de ${dadosPais.pais}!`,
        `O bioma/clima certo era ${dadosPais.correto}. ${dadosPais.explicacao}`,
        "erro"
      );
      portal = null;
      distanciaPercorrida = 0;
      avancarRodadaOuEncerrar();
    }
  }
}

// Desenha o cenário futurista, o robô, obstáculos e hologramas
function desenharCena() {
  const temaClaro = document.body.classList.contains("tema-claro");
  const corFundo = temaClaro ? "#e0fbfc" : "#0b132b";
  const corGrade = temaClaro ? "rgba(0, 119, 182, 0.12)" : "rgba(0, 245, 212, 0.1)";
  const corChao = temaClaro ? "#3d5a80" : "#1c2541";
  const corLinhaChao = temaClaro ? "#0077b6" : "#00f5d4";

  contexto.fillStyle = corFundo;
  contexto.fillRect(0, 0, canvas.width, canvas.height);

  contexto.strokeStyle = corGrade;
  contexto.lineWidth = 1;
  for (let x = 0; x < canvas.width; x += 40) {
    contexto.beginPath();
    contexto.moveTo(x, 0);
    contexto.lineTo(x, alturaChao);
    contexto.stroke();
  }
  for (let y = 40; y < alturaChao; y += 40) {
    contexto.beginPath();
    contexto.moveTo(0, y);
    contexto.lineTo(canvas.width, y);
    contexto.stroke();
  }

  contexto.fillStyle = corChao;
  contexto.fillRect(0, alturaChao, canvas.width, canvas.height - alturaChao);
  contexto.fillStyle = corLinhaChao;
  contexto.fillRect(0, alturaChao, canvas.width, 4);

  // Robô Explorador
  contexto.fillStyle = temaClaro ? "#0077b6" : "#00f5d4";
  contexto.fillRect(robo.x + 6, robo.y + 18, 32, 26);
  contexto.fillStyle = temaClaro ? "#13315c" : "#ffffff";
  contexto.fillRect(robo.x + 10, robo.y + 2, 24, 15);
  contexto.fillStyle = "#ffbe0b";
  contexto.fillRect(robo.x + 22, robo.y + 6, 10, 6);
  contexto.fillRect(robo.x + 20, robo.y - 5, 4, 7);

  const passo = !reduzirAnimacao && robo.noChao ? Math.sin(Date.now() / 80) * 3 : 0;
  contexto.fillStyle = "#ff595e";
  contexto.fillRect(robo.x + 8, robo.y + 44 + passo, 10, 10);
  contexto.fillRect(robo.x + 26, robo.y + 44 - passo, 10, 10);

  // Obstáculo
  if (obstaculo) {
    contexto.fillStyle = "#ff595e";
    contexto.fillRect(obstaculo.x, obstaculo.y, obstaculo.largura, obstaculo.altura);
    contexto.fillStyle = "#ffca3a";
    contexto.fillRect(obstaculo.x + 6, obstaculo.y + 6, obstaculo.largura - 12, obstaculo.altura - 12);
  }

  // Portal Holográfico
  if (portal) {
    contexto.fillStyle = temaClaro ? "rgba(0, 150, 199, 0.28)" : "rgba(58, 134, 255, 0.35)";
    contexto.fillRect(portal.x, portal.y, portal.largura, portal.altura);

    contexto.strokeStyle = temaClaro ? "#0077b6" : "#00f5d4";
    contexto.lineWidth = 3;
    contexto.strokeRect(portal.x, portal.y, portal.largura, portal.altura);

    contexto.fillStyle = temaClaro ? "#13315c" : "#0d1321";
    contexto.fillRect(portal.x - 55, portal.y - 44, 164, 34);
    contexto.strokeStyle = "#ffbe0b";
    contexto.strokeRect(portal.x - 55, portal.y - 44, 164, 34);

    contexto.fillStyle = "#ffbe0b";
    contexto.font = "bold 16px system-ui, sans-serif";
    contexto.textAlign = "center";
    contexto.fillText(`🌍 ${portal.pais}`, portal.x + 27, portal.y - 22);
  }
}

// Loop contínuo do jogo
function loopPrincipal() {
  if (!jogoAtivo) return;
  atualizarLogica();
  desenharCena();
  idAnimacao = requestAnimationFrame(loopPrincipal);
}

// Controles de teclado e toque
window.addEventListener("keydown", (evento) => {
  if (evento.code === "Space" || evento.code === "ArrowUp" || evento.code === "Enter") {
    evento.preventDefault();
    if (!jogoAtivo) {
      iniciarJogo();
    } else {
      pular();
    }
  }
});

botaoPular.addEventListener("click", pular);
botaoIniciar.addEventListener("click", iniciarJogo);
botaoReiniciar.addEventListener("click", iniciarJogo);

botaoOpcao1.addEventListener("click", () => escolherOpcaoPortal(botaoOpcao1.textContent));
botaoOpcao2.addEventListener("click", () => escolherOpcaoPortal(botaoOpcao2.textContent));

// Alternar tema manualmente
function aplicarTema(tema) {
  if (tema === "light" || tema === "claro") {
    document.body.classList.add("tema-claro");
  } else {
    document.body.classList.remove("tema-claro");
  }
  desenharCena();
}

botaoTema.addEventListener("click", () => {
  const estaClaro = document.body.classList.contains("tema-claro");
  aplicarTema(estaClaro ? "dark" : "light");
});

// Contrato de comunicação com o portal da escola
function notificarAlturaPortal() {
  const altura = document.documentElement.scrollHeight;
  window.parent.postMessage({ type: "vrgame:resize", height: altura }, "*");
}

window.addEventListener("message", (evento) => {
  const dados = evento.data;
  if (!dados || typeof dados !== "object") return;

  if (dados.type === "vrgame:theme" && dados.theme) {
    aplicarTema(dados.theme);
  }

  if (dados.type === "vrgame:fullscreen") {
    if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }
});

window.addEventListener("resize", notificarAlturaPortal);

// Desenha a tela inicial parada e avisa o portal que o jogo carregou
desenharCena();
window.parent.postMessage({ type: "vrgame:ready" }, "*");
notificarAlturaPortal();