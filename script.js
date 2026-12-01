const campoBusca = document.querySelector("#campo-busca");
const filtroCategoria = document.querySelector("#filtro-categoria");
const botaoAtivas = document.querySelector("#btn-gratuitos");
const contador = document.querySelector("#contador");
const lista = document.querySelector("#lista");
const mensagemVazia = document.querySelector("#msg-vazia");
const detalhe = document.querySelector("#detalhe");
const botoesIdioma = document.querySelectorAll(".btn-idioma");
const botoesFaq = document.querySelectorAll(".btn-faq");
const faqResposta = document.querySelector("#faq-resposta");

let idiomaAtual = "pt";
let itemDetalheAtual = null;
let faqAtivoAtual = null;

// t(): textos da interface (idiomas.js)
function t(chave) {
  return (TEXTOS_UI[idiomaAtual] && TEXTOS_UI[idiomaAtual][chave]) || TEXTOS_UI.pt[chave] || chave;
}

// tr(): campos { pt, en, zh } do dados.js
function tr(valor) {
  if (!valor) return "";
  if (typeof valor === "object") {
    return valor[idiomaAtual] || valor.pt || "";
  }
  return valor;
}

function traduzirTema(tipo) {
  const mapa = TEXTOS_UI[idiomaAtual] && TEXTOS_UI[idiomaAtual].temas;
  return (mapa && mapa[tipo]) || tipo;
}

function obterListaDados() {
  return typeof EXPOSICOES !== "undefined" && Array.isArray(EXPOSICOES) ? EXPOSICOES : [];
}

function normalizarItem(item) {
  return {
    id: item.id,
    nome: tr(item.nome),
    tema: item.tipo || "",
    descricao: tr(item.descricao),
    imagem: item.imagem || "img/placeholder.jpg",
    situacao: item.situacao || "ativa"
  };
}

// Opções do filtro geradas a partir do array
function popularFiltroTemas() {
  const valorAntes = filtroCategoria.value;
  const tipos = [];
  obterListaDados().forEach(function (item) {
    if (item.tipo && !tipos.includes(item.tipo)) tipos.push(item.tipo);
  });

  filtroCategoria.innerHTML = "";
  const optTodas = document.createElement("option");
  optTodas.value = "Todas";
  optTodas.textContent = t("todasCategorias");
  filtroCategoria.appendChild(optTodas);

  tipos.forEach(function (tipo) {
    const opt = document.createElement("option");
    opt.value = tipo;
    opt.textContent = traduzirTema(tipo);
    filtroCategoria.appendChild(opt);
  });

  filtroCategoria.value = tipos.includes(valorAntes) ? valorAntes : "Todas";
}

function somenteAtivasLigado() {
  return botaoAtivas.classList.contains("ativo");
}

function filtrarPontos() {
  const texto = campoBusca.value.toLowerCase().trim();
  const categoria = filtroCategoria.value;
  const soAtivas = somenteAtivasLigado();

  return obterListaDados().filter(function (itemBruto) {
    const item = normalizarItem(itemBruto);
    const passaNaBusca =
      item.nome.toLowerCase().includes(texto) ||
      item.descricao.toLowerCase().includes(texto);
    const passaNoTipo = categoria === "Todas" || categoria === "" || item.tema === categoria;
    const passaNaSituacao = !soAtivas || item.situacao === "ativa";
    return passaNaBusca && passaNoTipo && passaNaSituacao;
  });
}

function criarCartao(itemBruto) {
  const item = normalizarItem(itemBruto);
  const cartao = document.createElement("article");
  cartao.className = "cartao";
  cartao.setAttribute("tabindex", "0");
  cartao.setAttribute("aria-label", item.nome + " - " + traduzirTema(item.tema));

  cartao.innerHTML =
    '<img class="cartao-img" src="' + item.imagem + '" alt="' + item.nome + '" loading="lazy">' +
    '<div class="cartao-conteudo">' +
      '<h2>' + item.nome + '</h2>' +
      '<p>' + traduzirTema(item.tema) + '</p>' +
      '<span class="cartao-badge">' + t("situacao_" + item.situacao) + '</span>' +
    '</div>';

  cartao.addEventListener("click", function () {
    mostrarDetalhe(itemBruto);
  });
  cartao.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      mostrarDetalhe(itemBruto);
    }
  });
  return cartao;
}

function mostrarDetalhe(itemBruto) {
  itemDetalheAtual = itemBruto;
  const item = normalizarItem(itemBruto);

  detalhe.innerHTML =
    '<img class="detalhe-img" src="' + item.imagem + '" alt="' + item.nome + '">' +
    '<h2>' + item.nome + '</h2>' +
    '<p><strong>' + t("temaLabel") + '</strong> ' + traduzirTema(item.tema) + '</p>' +
    '<p><strong>' + t("situacaoLabel") + '</strong> ' + t("situacao_" + item.situacao) + '</p>' +
    '<p>' + item.descricao + '</p>' +
    '<button id="btn-voltar" type="button">' + t("btnVoltar") + '</button>';

  const btnVoltar = document.querySelector("#btn-voltar");
  btnVoltar.addEventListener("click", fecharDetalhe);

  detalhe.hidden = false;
  lista.hidden = true;
  contador.hidden = true;
  mensagemVazia.hidden = true;
  btnVoltar.focus();
}

function fecharDetalhe() {
  itemDetalheAtual = null;
  detalhe.hidden = true;
  lista.hidden = false;
  contador.hidden = false;
}

// Bloco fixo com horário, ingresso e gratuidades (RF01)
function renderizarBlocoVisita() {
  const alvo = document.querySelector("#lista-visita");
  if (!alvo) return;
  document.querySelector("#titulo-visita").textContent = t("tituloVisita");
  const rotulos = t("faqBotoes");
  alvo.innerHTML = "";
  ["horario", "ingresso", "gratuidade"].forEach(function (chave) {
    const info = DADOS_FAQ[chave][idiomaAtual] || DADOS_FAQ[chave].pt;
    const li = document.createElement("li");
    const rotulo = document.createElement("strong");
    rotulo.textContent = rotulos[chave] + ": ";
    li.appendChild(rotulo);
    li.appendChild(document.createTextNode(info.texto));
    alvo.appendChild(li);
  });
}

function atualizarTextosEstaticos() {
  document.documentElement.lang = idiomaAtual === "zh" ? "zh-CN" : idiomaAtual === "en" ? "en" : "pt-BR";
  document.querySelector("#titulo-site").textContent = t("tituloSite");
  document.querySelector("#nav-vitrine").textContent = t("navVitrine");
  document.querySelector("#nav-como").textContent = t("navComoFizemos");
  document.querySelectorAll("nav a").forEach(function (a) {
    a.setAttribute("href", a.getAttribute("href").split("?")[0] + "?lang=" + idiomaAtual);
  });
  document.querySelector("#lbl-busca").textContent = t("lblBusca");
  campoBusca.placeholder = t("placeholderBusca");
  document.querySelector("#lbl-categoria").textContent = t("lblCategoria");
  botaoAtivas.textContent = t("btnGratuitos");
  mensagemVazia.textContent = t("msgVazia");
  document.querySelector("#titulo-faq").textContent = t("tituloFaq");
  document.querySelector("#subtitulo-faq").textContent = t("subtituloFaq");

  const labelsFaq = t("faqBotoes");
  botoesFaq.forEach(function (btn) {
    const chave = btn.getAttribute("data-faq");
    if (labelsFaq[chave]) btn.textContent = labelsFaq[chave];
  });
  renderizarBlocoVisita();
}

function renderizarFaq(chave) {
  if (!chave || !DADOS_FAQ[chave]) {
    faqResposta.hidden = true;
    faqResposta.innerHTML = "";
    botoesFaq.forEach(function (b) {
      b.setAttribute("aria-expanded", "false");
    });
    return;
  }

  const info = DADOS_FAQ[chave][idiomaAtual] || DADOS_FAQ[chave].pt;
  botoesFaq.forEach(function (b) {
    b.setAttribute("aria-expanded", b.getAttribute("data-faq") === chave ? "true" : "false");
  });

  faqResposta.innerHTML =
    "<p>" + info.texto + "</p>" +
    '<p class="faq-fonte">' + info.fonte + "</p>";
  faqResposta.hidden = false;
}

function atualizarTela(manterDetalhe) {
  if (!manterDetalhe) fecharDetalhe();

  const itens = filtrarPontos();
  lista.innerHTML = "";
  itens.forEach(function (item) {
    lista.appendChild(criarCartao(item));
  });

  contador.textContent =
    itens.length + " " + (itens.length === 1 ? t("resultadoSingular") : t("resultadoPlural"));
  mensagemVazia.hidden = itens.length !== 0;

  if (manterDetalhe && itemDetalheAtual) mostrarDetalhe(itemDetalheAtual);
}

// Troca de idioma sem recarregar a página
function mudarIdioma(novoIdioma) {
  idiomaAtual = novoIdioma;

  botoesIdioma.forEach(function (btn) {
    const atual = btn.getAttribute("data-lang") === novoIdioma;
    btn.classList.toggle("ativo", atual);
    btn.setAttribute("aria-pressed", atual ? "true" : "false");
  });

  atualizarTextosEstaticos();
  popularFiltroTemas();
  atualizarTela(Boolean(itemDetalheAtual));
  if (faqAtivoAtual) renderizarFaq(faqAtivoAtual);
}

// Eventos
campoBusca.addEventListener("input", function () {
  atualizarTela(false);
});

filtroCategoria.addEventListener("change", function () {
  atualizarTela(false);
});

botaoAtivas.addEventListener("click", function () {
  botaoAtivas.classList.toggle("ativo");
  botaoAtivas.setAttribute("aria-pressed", String(somenteAtivasLigado()));
  atualizarTela(false);
});

botoesIdioma.forEach(function (btn) {
  btn.addEventListener("click", function () {
    mudarIdioma(btn.getAttribute("data-lang"));
  });
});

// FAQ: clique abre e fecha, Esc fecha
botoesFaq.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const chave = btn.getAttribute("data-faq");
    faqAtivoAtual = faqAtivoAtual === chave ? null : chave;
    renderizarFaq(faqAtivoAtual);
  });
});

document.addEventListener("keydown", function (e) {
  if (e.key !== "Escape") return;
  if (faqAtivoAtual) {
    const anterior = document.querySelector('.btn-faq[data-faq="' + faqAtivoAtual + '"]');
    faqAtivoAtual = null;
    renderizarFaq(null);
    if (anterior) anterior.focus();
  } else if (itemDetalheAtual) {
    fecharDetalhe();
  }
});

// Inicialização: idioma vindo da URL (?lang=en) ou português
const langUrl = new URLSearchParams(location.search).get("lang");
if (["pt", "en", "zh"].includes(langUrl)) idiomaAtual = langUrl;
mudarIdioma(idiomaAtual);
